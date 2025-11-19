import path from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { GoogleGenAI, Type } from '@google/genai';
import type { AnalysisResponse } from './types';

const MODEL_NAME = 'gemini-3-pro-preview';
const SYSTEM_INSTRUCTION = `
  You are an expert Senior Property Lawyer in New South Wales (NSW), Australia. 
  Your task is to review a provided Contract of Sale for Land.
  
  You must compare the uploaded document against:
  1. The standard Law Society of NSW Contract for the Sale and Purchase of Land (2022 Edition or latest).
  2. The Conveyancing Act 1919 (NSW).
  3. Conveyancing (Sale of Land) Regulation 2022 (NSW).

  Your goal is to identify:
  - Special conditions that deviate significantly from the standard form to the detriment of the purchaser.
  - Missing required documents (e.g., Section 10.7 certificate, Sewerage diagram, Title search).
  - Clauses that attempt to exclude statutory warranties or cooling-off rights illegally.
  - Any "sunset clauses" or highly restrictive covenants.

  Do not provide general advice. Be specific about the text in the document provided.
  If the document appears to be a blank form, state that in the summary.
`;

type NextFunction = () => void;
type Middleware = (req: IncomingMessage, res: ServerResponse, next: NextFunction) => void;

interface AnalyzeRequestBody {
  data?: string;
  mimeType?: string;
}

const JSON_HEADERS = { 'Content-Type': 'application/json' };

const collectRequestBody = async (req: IncomingMessage): Promise<string> => {
  const chunks: Uint8Array[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks).toString('utf-8');
};

const createGeminiMiddleware = (apiKey?: string): Middleware => {
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  return async (req, res, next) => {
    if (req.method === 'OPTIONS') {
      res.statusCode = 204;
      res.end();
      return;
    }

    if (req.method !== 'POST') {
      res.writeHead(405, JSON_HEADERS);
      res.end(JSON.stringify({ error: 'Method not allowed' }));
      return;
    }

    if (!ai) {
      res.writeHead(500, JSON_HEADERS);
      res.end(JSON.stringify({ error: 'Server configuration error: missing API key.' }));
      return;
    }

    try {
      const raw = await collectRequestBody(req);
      const body = raw ? (JSON.parse(raw) as AnalyzeRequestBody) : {};
      const { data, mimeType } = body;

      if (!data || !mimeType) {
        res.writeHead(400, JSON_HEADERS);
        res.end(JSON.stringify({ error: 'Invalid payload.' }));
        return;
      }

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data,
              },
            },
            {
              text: "Analyze this contract of sale. Compare it to the standard NSW legislation and contract format. Provide a list of risks, deviations, or concerns.",
            },
          ],
        },
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: {
                type: Type.STRING,
                description: 'A brief executive summary of the contract review (approx 2-3 sentences).',
              },
              items: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    section: { type: Type.STRING, description: 'The clause number or section title.' },
                    riskLevel: { type: Type.STRING, enum: ['High', 'Medium', 'Low', 'Info'] },
                    concern: { type: Type.STRING, description: 'Explanation of why this is a risk or issue.' },
                    recommendation: { type: Type.STRING, description: "Actionable advice for the user (e.g., 'Request deletion')." },
                    referenceToAct: { type: Type.STRING, description: 'Optional reference to specific NSW legislation if applicable.' },
                  },
                  required: ['section', 'riskLevel', 'concern', 'recommendation'],
                },
              },
            },
            required: ['summary', 'items'],
          },
        },
      });

      const text = response.text;
      if (!text) {
        throw new Error('Empty response from Gemini');
      }

      JSON.parse(text) as AnalysisResponse; // validate shape early

      res.writeHead(200, JSON_HEADERS);
      res.end(text);
    } catch (error) {
      console.error('Gemini proxy error:', error);
      res.writeHead(500, JSON_HEADERS);
      res.end(JSON.stringify({ error: 'Failed to analyze document.' }));
    }
  };
};

const geminiProxyPlugin = (apiKey?: string): Plugin => ({
  name: 'gemini-proxy-endpoint',
  configureServer(server) {
    server.middlewares.use('/api/analyze', createGeminiMiddleware(apiKey));
  },
  configurePreviewServer(server) {
    server.middlewares.use('/api/analyze', createGeminiMiddleware(apiKey));
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');

  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react(), geminiProxyPlugin(env.GEMINI_API_KEY)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});
