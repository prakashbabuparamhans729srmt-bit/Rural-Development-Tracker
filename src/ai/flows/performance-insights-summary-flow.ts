
'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * @fileOverview A Genkit flow for generating executive summaries for rural development data.
 *
 * - performanceInsightsSummary - A function that generates an executive summary.
 * - PerformanceInsightsSummaryInput - The input type for the performanceInsightsSummary function.
 * - PerformanceInsightsSummaryOutput - The return type for the performanceInsightsSummary function.
 */

const PerformanceInsightsSummaryInputSchema = z.object({
  region: z.string().optional().describe('The geographical region (e.g., district, state) for which to generate the summary. E.g., "उत्तर प्रदेश"'),
  scheme: z.string().optional().describe('The specific rural development scheme for which to generate the summary. E.g., "PM किसान सम्मान निधि"'),
  mainMetricsSummary: z.string().optional().describe('Summarized key performance indicators as a string.'),
  cropProductionSummary: z.string().optional().describe('Summary of major crop production by state/region.'),
  districtCropProductionTable: z.string().optional().describe('Detailed district-wise crop production data.'),
  cooperativeBankTable: z.string().optional().describe('Data for cooperative banks and loan distribution.'),
  animalHusbandrySummary: z.string().optional().describe('Summary of animal husbandry and veterinary services.'),
  kvkActivitiesSummary: z.string().optional().describe('Summary of KVK activities.'),
  alertsAndNotifications: z.string().optional().describe('A list of active alerts and notifications.'),
});
export type PerformanceInsightsSummaryInput = z.infer<typeof PerformanceInsightsSummaryInputSchema>;

const PerformanceInsightsSummaryOutputSchema = z.object({
  executiveSummary: z.string().describe('A comprehensive paragraph in Hindi.'),
  keyAchievements: z.array(z.string()).describe('List of achievements in Hindi.'),
  significantChallenges: z.array(z.string()).describe('List of challenges in Hindi.'),
  potentialCauses: z.array(z.string()).describe('List of causes in Hindi.'),
});
export type PerformanceInsightsSummaryOutput = z.infer<typeof PerformanceInsightsSummaryOutputSchema>;

export async function performanceInsightsSummary(input: PerformanceInsightsSummaryInput): Promise<PerformanceInsightsSummaryOutput> {
  return performanceInsightsSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'performanceInsightsSummaryPrompt',
  input: { schema: PerformanceInsightsSummaryInputSchema },
  output: { schema: PerformanceInsightsSummaryOutputSchema },
  prompt: `You are an AI assistant tasked with generating a comprehensive executive summary for rural development initiatives.
Analyze the provided data carefully. The output language must be Hindi.

---
Data provided:

{{#if region}}Region: {{{region}}}{{/if}}
{{#if scheme}}Scheme: {{{scheme}}}{{/if}}
{{#if mainMetricsSummary}}Key Metrics: {{{mainMetricsSummary}}}{{/if}}
{{#if cropProductionSummary}}Crop Summary: {{{cropProductionSummary}}}{{/if}}
{{#if alertsAndNotifications}}Active Alerts: {{{alertsAndNotifications}}}{{/if}}

Generate the executive summary in JSON format.
Ensure 'executiveSummary' is a detailed paragraph in Hindi.
'keyAchievements', 'significantChallenges', and 'potentialCauses' must be arrays of strings in Hindi.`
});

const performanceInsightsSummaryFlow = ai.defineFlow(
  {
    name: 'performanceInsightsSummaryFlow',
    inputSchema: PerformanceInsightsSummaryInputSchema,
    outputSchema: PerformanceInsightsSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) throw new Error("Failed to generate summary.");
    return output;
  }
);
