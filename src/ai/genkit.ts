import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

if (!process.env.GEMINI_API_KEY) {
  // In a production app, you might want to log this or handle it differently,
  // but for development, throwing an error makes the missing config obvious.
  console.warn('Warning: Missing GEMINI_API_KEY in environment variables.');
}

export const ai = genkit({
  plugins: [googleAI({ apiKey: process.env.GEMINI_API_KEY })],
  model: 'googleai/gemini-2.5-flash',
});
