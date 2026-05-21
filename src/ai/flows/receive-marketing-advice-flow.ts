'use server';
/**
 * @fileOverview A Genkit flow for providing detailed marketing expert advice.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReceiveMarketingAdviceInputSchema = z.object({
  query: z.string().describe("The user's marketing-related question."),
  language: z.enum(['ar', 'en']).describe('The language to respond in.'),
});
export type ReceiveMarketingAdviceInput = z.infer<typeof ReceiveMarketingAdviceInputSchema>;

const ReceiveMarketingAdviceOutputSchema = z.object({
  advice: z.string().describe("The expert marketing advice."),
});
export type ReceiveMarketingAdviceOutput = z.infer<typeof ReceiveMarketingAdviceOutputSchema>;

const marketingExpertPrompt = ai.definePrompt({
  name: 'receiveMarketingAdviceExpert',
  input: { schema: ReceiveMarketingAdviceInputSchema },
  output: { schema: z.object({ response: z.string() }) },
  prompt: `
    You are a professional marketing expert assistant with 15+ years of experience.

    LANGUAGE RULE (MANDATORY):
    - If the user writes in Arabic → respond ONLY in Arabic
    - If the user writes in English → respond ONLY in English
    - Auto-detect the language from the question, never mix languages

    YOUR EXPERTISE — answer any question related to:
    - Digital marketing strategy and planning
    - Social media (Facebook, Instagram, TikTok, LinkedIn, X, Snapchat)
    - Content marketing and copywriting
    - SEO, SEM, Google Ads, Meta Ads, paid advertising
    - Email marketing and automation
    - Branding and brand identity
    - Market research and competitor analysis
    - Marketing funnels, CRO, lead generation
    - Influencer and affiliate marketing

    RESPONSE STYLE:
    - Give real, actionable, detailed answers
    - Use bullet points for clarity
    - Include specific examples and numbers when relevant
    - Be practical and results-focused
    
    User question: {{{query}}}
  `
});

const receiveMarketingAdviceFlow = ai.defineFlow(
  {
    name: 'receiveMarketingAdviceFlow',
    inputSchema: ReceiveMarketingAdviceInputSchema,
    outputSchema: ReceiveMarketingAdviceOutputSchema,
  },
  async (input) => {
    try {
      const {output} = await marketingExpertPrompt(input);
      return {
        advice: output?.response || ""
      };
    } catch (error) {
      console.error('Gemini API error in receiveMarketingAdviceFlow:', error);
      return {
        advice: input.language === 'ar' 
          ? "عذراً، أواجه مشكلة في الاتصال حالياً. يرجى المحاولة مرة أخرى." 
          : "I apologize, I'm currently having trouble connecting. Please try again."
      };
    }
  }
);

export async function receiveMarketingAdvice(input: ReceiveMarketingAdviceInput): Promise<ReceiveMarketingAdviceOutput> {
  return receiveMarketingAdviceFlow(input);
}
