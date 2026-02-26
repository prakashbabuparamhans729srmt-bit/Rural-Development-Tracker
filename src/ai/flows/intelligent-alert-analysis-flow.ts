'use server';
/**
 * @fileOverview This file defines a Genkit flow for analyzing critical alerts in rural development.
 *
 * - analyzeAlert - A function that triggers the AI analysis of a given alert message.
 * - IntelligentAlertAnalysisInput - The input type for the analyzeAlert function.
 * - IntelligentAlertAnalysisOutput - The return type for the analyzeAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Defines the input schema for the intelligent alert analysis flow.
 * @property {string} alertMessage - The critical alert message that needs analysis.
 */
const IntelligentAlertAnalysisInputSchema = z.object({
  alertMessage: z.string().describe('The critical alert message that needs analysis.'),
});
export type IntelligentAlertAnalysisInput = z.infer<typeof IntelligentAlertAnalysisInputSchema>;

/**
 * Defines the output schema for the intelligent alert analysis flow.
 * @property {string} analysis - A concise analysis of the alert, explaining its significance and potential impact.
 * @property {string[]} probableCauses - A list of probable causes that might have triggered the alert.
 * @property {string} context - Relevant context or background information related to the alert.
 * @property {string[]} recommendations - Actionable recommendations to address the alert.
 * @property {string[]} furtherInvestigationAreas - Specific areas that require further investigation to understand or resolve the alert.
 */
const IntelligentAlertAnalysisOutputSchema = z.object({
  analysis: z.string().describe('A concise analysis of the alert, explaining its significance and potential impact.'),
  probableCauses: z.array(z.string()).describe('A list of probable causes that might have triggered the alert.'),
  context: z.string().describe('Relevant context or background information related to the alert.'),
  recommendations: z.array(z.string()).describe('Actionable recommendations to address the alert.'),
  furtherInvestigationAreas: z.array(z.string()).describe('Specific areas that require further investigation to understand or resolve the alert.'),
});
export type IntelligentAlertAnalysisOutput = z.infer<typeof IntelligentAlertAnalysisOutputSchema>;

/**
 * Wrapper function to trigger the intelligent alert analysis flow.
 * @param {IntelligentAlertAnalysisInput} input - The input containing the alert message.
 * @returns {Promise<IntelligentAlertAnalysisOutput>} The AI-generated analysis of the alert.
 */
export async function analyzeAlert(input: IntelligentAlertAnalysisInput): Promise<IntelligentAlertAnalysisOutput> {
  return intelligentAlertAnalysisFlow(input);
}

/**
 * Defines the prompt for the intelligent alert analysis, guiding the LLM to provide structured insights.
 */
const intelligentAlertAnalysisPrompt = ai.definePrompt({
  name: 'intelligentAlertAnalysisPrompt',
  input: {schema: IntelligentAlertAnalysisInputSchema},
  output: {schema: IntelligentAlertAnalysisOutputSchema},
  prompt: `You are an expert rural development monitoring officer, specializing in analyzing critical alerts related to agriculture, cooperatives, livestock, and rural development programs.

A critical alert has been triggered: "{{{alertMessage}}}"

Your task is to provide a comprehensive analysis of this alert, including:
1.  A concise analysis explaining the alert's significance and potential impact.
2.  A list of probable causes that might have triggered this alert.
3.  Any relevant context or background information.
4.  Actionable recommendations to address the alert.
5.  Specific areas that require further investigation to understand or resolve the alert.

Ensure your output is structured as a JSON object matching the provided schema, and be as specific and actionable as possible.`,
});

/**
 * Defines the Genkit flow for intelligent alert analysis.
 * It takes an alert message and uses an AI model to generate a structured analysis.
 */
const intelligentAlertAnalysisFlow = ai.defineFlow(
  {
    name: 'intelligentAlertAnalysisFlow',
    inputSchema: IntelligentAlertAnalysisInputSchema,
    outputSchema: IntelligentAlertAnalysisOutputSchema,
  },
  async (input) => {
    const {output} = await intelligentAlertAnalysisPrompt(input);
    if (!output) {
      throw new Error('Failed to generate alert analysis output.');
    }
    return output;
  }
);
