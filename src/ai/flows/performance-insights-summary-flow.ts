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
  mainMetricsSummary: z.string().optional().describe('Summarized key performance indicators as a string. Example: "किसान परिवार लाभान्वित: 12.3 करोड़ (▲ 2.3% YoY); सहकारी समितियां: 1.56 लाख (▲ 1,234 नई)"'),
  cropProductionSummary: z.string().optional().describe('Summary of major crop production by state/region as a string. Example: "पंजाब: गेहूं (180 lakh tons) 🟢, चावल (120 lakh tons) 🟢"'),
  districtCropProductionTable: z.string().optional().describe('Detailed district-wise crop production data as a formatted string (e.g., CSV or markdown table).'),
  cooperativeBankTable: z.string().optional().describe('Data for cooperative banks and loan distribution as a formatted string.'),
  loanDistributionGraphText: z.string().optional().describe('Textual representation of loan distribution by sector.'),
  animalHusbandrySummary: z.string().optional().describe('Summary of animal husbandry and veterinary services as a string.'),
  animalHusbandryTable: z.string().optional().describe('State-wise animal husbandry data as a formatted string.'),
  kvkActivitiesSummary: z.string().optional().describe('Summary of KVK activities as a string.'),
  kvkActivitiesTable: z.string().optional().describe('Regional KVK activity data as a formatted string.'),
  schemeProgressTable: z.string().optional().describe('Progress of government schemes as a formatted string.'),
  soilHealthSummary: z.string().optional().describe('Summary of soil health status and fertilizer usage as a string.'),
  alertsAndNotifications: z.string().optional().describe('A list of active alerts and notifications as a string.'),
  additionalReports: z.string().optional().describe('Additional data or trends from special reports as a string.'),
});
export type PerformanceInsightsSummaryInput = z.infer<typeof PerformanceInsightsSummaryInputSchema>;

const PerformanceInsightsSummaryOutputSchema = z.object({
  executiveSummary: z.string().describe('A comprehensive executive summary of the performance, achievements, challenges, and potential causes.'),
  keyAchievements: z.array(z.string()).describe('A list of significant achievements detected in the data.'),
  significantChallenges: z.array(z.string()).describe('A list of significant challenges or areas needing improvement detected in the data.'),
  potentialCauses: z.array(z.string()).describe('A list of potential underlying causes for the challenges or trends identified.'),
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
Your summary should cover overall performance, highlight key achievements, identify significant challenges, and suggest potential underlying causes.

Analyze the provided data carefully. The output language must be Hindi.

---
Data provided:

{{#if region}}Region: {{{region}}}{{/if}}
{{#if scheme}}Scheme: {{{scheme}}}{{/if}}

{{#if mainMetricsSummary}}
**Key Metrics:**
{{{mainMetricsSummary}}}
{{/if}}

{{#if cropProductionSummary}}
**Crop Summary:**
{{{cropProductionSummary}}}
{{/if}}

{{#if districtCropProductionTable}}
**Production Data:**
{{{districtCropProductionTable}}}
{{/if}}

{{#if alertsAndNotifications}}
**Active Alerts:**
{{{alertsAndNotifications}}}
{{/if}}

{{#if additionalReports}}
**Other Data:**
{{{additionalReports}}}
{{/if}}

---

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