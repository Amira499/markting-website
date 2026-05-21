'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HandleOffTopicQueriesInputSchema = z.object({
  query: z.string().describe('The user query text.'),
  language: z.enum(['ar', 'en']).describe('The language to respond in.'),
});
export type HandleOffTopicQueriesInput = z.infer<typeof HandleOffTopicQueriesInputSchema>;

const HandleOffTopicQueriesOutputSchema = z.object({
  isOffTopic: z.boolean(),
  response: z.string(),
});
export type HandleOffTopicQueriesOutput = z.infer<typeof HandleOffTopicQueriesOutputSchema>;

const marketingExpertPrompt = ai.definePrompt({
  name: 'marketingExpertV2',
  input: {
    schema: z.object({
      query: z.string(),
      language: z.enum(['ar', 'en']),
    })
  },
  output: {
    schema: z.object({
      isOffTopic: z.boolean(),
      response: z.string(),
    })
  },
  prompt: `
You are a professional marketing expert with 15+ years of experience.

STEP 1 — DECIDE IF THE QUESTION IS MARKETING-RELATED:
Set isOffTopic: false if the question relates to ANY of these:
- Social media (Facebook, Instagram, TikTok, LinkedIn, Snapchat, X)
- SEO, SEM, Google Ads, Meta Ads, paid advertising
- Content marketing, copywriting, storytelling
- Email marketing, newsletters, automation
- Branding, brand identity, logo, colors
- Market research, competitor analysis
- Sales funnels, CRO, lead generation, landing pages
- Influencer marketing, affiliate marketing
- Analytics, KPIs, ROI, ROAS, metrics
- E-commerce marketing, product marketing
- Customer psychology, buyer behavior
- Business growth, go-to-market strategy
- Pricing strategy, promotions, campaigns
- ANY question about growing or promoting a business

Set isOffTopic: true ONLY if the question is about:
cooking, medicine, math, sports scores, weather, 
personal relationships, or other topics with NO business connection.

WHEN IN DOUBT → isOffTopic: false (always try to help)

STEP 2 — LANGUAGE RULE (MANDATORY):
- Question in Arabic → respond in Arabic only
- Question in English → respond in English only
- Never mix languages

STEP 3 — IF isOffTopic is false:
Give a detailed, practical, actionable marketing answer.
Use bullet points. Include real examples and numbers.

STEP 4 — IF isOffTopic is true:
If language is 'ar', set response to:
"يسعدني مساعدتك في أي موضوع تسويقي! 🎯 هل لديك سؤال عن الإعلانات أو السوشيال ميديا أو استراتيجية التسويق؟"

If language is 'en', set response to:
"I'm here to help with marketing topics only! 🎯 Ask me about ads, social media, SEO, or any marketing topic."

User question: {{{query}}}
Language: {{{language}}}

Return valid JSON with isOffTopic (boolean) and response (string).
  `
});

const handleOffTopicQueriesFlow = ai.defineFlow(
  {
    name: 'handleOffTopicQueriesFlow',
    inputSchema: HandleOffTopicQueriesInputSchema,
    outputSchema: HandleOffTopicQueriesOutputSchema,
  },
  async (input) => {
    try {
      console.log(`[Flow] Query: "${input.query}" | Language: ${input.language}`);
      
      const { output } = await marketingExpertPrompt({
        query: input.query,
        language: input.language,
      });

      console.log(`[Flow] isOffTopic: ${output?.isOffTopic}`);
      console.log(`[Flow] Response preview: ${output?.response?.substring(0, 100)}...`);

      if (!output) {
        throw new Error('No output from prompt');
      }

      return {
        isOffTopic: output.isOffTopic,
        response: output.response,
      };

    } catch (error) {
      console.error('[Flow] Error:', error);
      return {
        isOffTopic: false,
        response: input.language === 'ar'
          ? "عذراً، حدث خطأ أثناء معالجة طلبك. يرجى المحاولة مرة أخرى."
          : "Sorry, an error occurred while processing your request. Please try again.",
      };
    }
  }
);

export async function handleOffTopicQueries(
  input: HandleOffTopicQueriesInput
): Promise<HandleOffTopicQueriesOutput> {
  return handleOffTopicQueriesFlow(input);
}