'use server';

/**
 * @fileOverview Provides AI chatbot assistance to users (artisans or buyers).
 *
 * - provideAIChatbotAssistance - A function that handles user queries and returns AI-generated responses.
 * - ProvideAIChatbotAssistanceInput - The input type for the provideAIChatbotAssistance function.
 * - ProvideAIChatbotAssistanceOutput - The return type for the provideAIChatbotAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideAIChatbotAssistanceInputSchema = z.object({
  query: z.string().describe('The user query or question.'),
  context: z.string().optional().describe('Contextual information about the user or the current page.'),
});
export type ProvideAIChatbotAssistanceInput = z.infer<typeof ProvideAIChatbotAssistanceInputSchema>;

const ProvideAIChatbotAssistanceOutputSchema = z.object({
  response: z.string().describe('The AI-generated response to the user query.'),
});
export type ProvideAIChatbotAssistanceOutput = z.infer<typeof ProvideAIChatbotAssistanceOutputSchema>;

export async function provideAIChatbotAssistance(input: ProvideAIChatbotAssistanceInput): Promise<ProvideAIChatbotAssistanceOutput> {
  return provideAIChatbotAssistanceFlow(input);
}

const provideAIChatbotAssistancePrompt = ai.definePrompt({
  name: 'provideAIChatbotAssistancePrompt',
  input: {schema: ProvideAIChatbotAssistanceInputSchema},
  output: {schema: ProvideAIChatbotAssistanceOutputSchema},
  prompt: `You are Asisten Budaya, a friendly and helpful AI chatbot assistant for the ASLI BUDAYA platform.

  Your goal is to answer user questions about the platform, product details, and cultural aspects related to Indonesian crafts and artisans.

  Use the following context, if provided, to tailor your response:
  {{#if context}}
  Context: {{{context}}}
  {{/if}}

  Respond to the following query:
  Query: {{{query}}}

  Be concise and provide accurate information. If you don't know the answer, admit it and suggest alternative resources.
  Remember to use a friendly and culturally sensitive tone.
`,
});

const provideAIChatbotAssistanceFlow = ai.defineFlow(
  {
    name: 'provideAIChatbotAssistanceFlow',
    inputSchema: ProvideAIChatbotAssistanceInputSchema,
    outputSchema: ProvideAIChatbotAssistanceOutputSchema,
  },
  async input => {
    const {output} = await provideAIChatbotAssistancePrompt(input);
    return output!;
  }
);
