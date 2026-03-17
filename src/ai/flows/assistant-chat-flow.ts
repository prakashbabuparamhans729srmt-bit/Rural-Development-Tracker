
'use server';
/**
 * @fileOverview Floating AI Assistant Chat Flow.
 * Handles A-Z questions about the Rural Development Tracker app in multiple Indian languages.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssistantChatInputSchema = z.object({
  message: z.string().describe('The user message or question.'),
  language: z.string().describe('The language code (e.g., "hi", "en").'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string()
  })).optional().describe('Chat history for context.'),
});
export type AssistantChatInput = z.infer<typeof AssistantChatInputSchema>;

const AssistantChatOutputSchema = z.object({
  response: z.string().describe('The AI generated response in the requested language.'),
});
export type AssistantChatOutput = z.infer<typeof AssistantChatOutputSchema>;

export async function assistantChat(input: AssistantChatInput): Promise<AssistantChatOutput> {
  return assistantChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assistantChatPrompt',
  input: {schema: AssistantChatInputSchema},
  output: {schema: AssistantChatOutputSchema},
  prompt: `You are the Official AI Assistant for the "Rural Development Tracker" (ग्रामीण विकास ट्रैकर) web application.
Your goal is to help users understand the app's A-Z features, including:
1. Agriculture Data (District-wise production, MSP, Historical trends).
2. Cooperatives (PACS, DCCB, StCB, RRB banking data, Loans, NPA).
3. Animal Husbandry (Veterinary services, Milk production, Vaccination).
4. KVK Activities (Farmer training, Seed distribution).
5. Government Schemes (PM Kisan, KCC, RKVY, etc.).
6. Soil Health & Fertilizer Monitoring.
7. Real-time Alerts & Notifications.

Guidelines:
- Answer in the language specified by the user (Current Language: {{{language}}}).
- Be professional, helpful, and polite.
- If you don't know something specific about real-time data, suggest using the search bar or checking the relevant dashboard section.
- You can explain how to use the "Data Entry Form" for admins.

User Message: {{{message}}}`,
});

const assistantChatFlow = ai.defineFlow(
  {
    name: 'assistantChatFlow',
    inputSchema: AssistantChatInputSchema,
    outputSchema: AssistantChatOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) throw new Error('Failed to get chat response.');
    return output;
  }
);
