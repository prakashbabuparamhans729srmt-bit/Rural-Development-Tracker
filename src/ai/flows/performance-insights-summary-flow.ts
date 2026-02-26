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
  cropProductionSummary: z.string().optional().describe('Summary of major crop production by state/region as a string. Example: "पंजाब: गेहूं (180 लाख टन) 🟢, चावल (120 लाख टन) 🟢"'),
  districtCropProductionTable: z.string().optional().describe('Detailed district-wise crop production data as a formatted string (e.g., CSV or markdown table). Example: "जिला,प्रमुख फसल,उत्पादन (लाख टन),लक्ष्य (लाख टन),उपलब्धि (%),MSP मूल्य,स्थिति\nसहारनपुर,गन्ना,89.5,95.0,94,₹340,🟡"'),
  cooperativeBankTable: z.string().optional().describe('Data for cooperative banks and loan distribution as a formatted string (e.g., CSV or markdown table). Example: "संस्था,संख्या,सदस्य (लाख),ऋण वितरण (करोड़),बकाया (करोड़),NPA (%),स्थिति\nPACS (प्राथमिक),95000,1234,45678,12345,7.8,🟡"'),
  loanDistributionGraphText: z.string().optional().describe('Textual representation of loan distribution by sector. Example: "कृषि ऋण: 65%; पशुपालन ऋण: 12%"'),
  animalHusbandrySummary: z.string().optional().describe('Summary of animal husbandry and veterinary services as a string. Example: "पशु चिकित्सालय: 12,345; पशु चिकित्सा उपकेंद्र: 25,678"'),
  animalHusbandryTable: z.string().optional().describe('State-wise animal husbandry data as a formatted string. Example: "राज्य,पशुधन संख्या (लाख),दुग्ध उत्पादन,टीकाकरण (%),उपचारित पशु (लाख),स्थिति\nउत्तर प्रदेश,678,289 लाख टन,78,45,🟡"'),
  kvkActivitiesSummary: z.string().optional().describe('Summary of KVK activities as a string. Example: "कुल KVK: 731; प्रशिक्षित किसान (मासिक): 1,23,456"'),
  kvkActivitiesTable: z.string().optional().describe('Regional KVK activity data as a formatted string. Example: "क्षेत्र,KVK संख्या,प्रशिक्षित किसान,बीज वितरण (कुंतल),मृदा परीक्षण (नमूने),स्थिति\nउत्तर क्षेत्र,156,34567,12345,45678,🟢"'),
  schemeProgressTable: z.string().optional().describe('Progress of government schemes as a formatted string. Example: "योजना का नाम,लाभार्थी (लाख),बजट (करोड़),व्यय (करोड़),उपलब्धि (%),स्थिति\nPM किसान सम्मान निधि,1234,18000,16542,92,🟢"'),
  soilHealthSummary: z.string().optional().describe('Summary of soil health status and fertilizer usage as a string. Example: "मृदा स्वास्थ्य: उत्तम: 35%, मध्यम: 45%, खराब: 20%; उर्वरक उपयोग (लाख टन): यूरिया: 345, डीएपी: 128"'),
  alertsAndNotifications: z.string().optional().describe('A list of active alerts and notifications as a string. Example: "🔴 क्रिटिकल: ग्रामीण बैंकों (RRB) का NPA 8.9%, तत्काल सुधार आवश्यक; 🟡 चेतावनी: PM फसल बीमा योजना में 80% लक्ष्य"'),
  additionalReports: z.string().optional().describe('Additional data or trends from special reports as a string. Example: "फसल उत्पादन रुझान (लाख टन): गेहूं (2025): 1180; सहकारी बैंकों का स्वास्थ्य: RRB NPA: 8.9%, लाभ: -234 करोड़"'),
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
The output should be structured into an 'executiveSummary' string and separate lists for 'keyAchievements', 'significantChallenges', and 'potentialCauses'.

Analyze the provided data carefully. If a specific 'region' or 'scheme' is mentioned, focus your summary on that area.

---
Data provided:

{{#if region}}
Region of focus: {{{region}}}
{{/if}}

{{#if scheme}}
Scheme of focus: {{{scheme}}}
{{/if}}

{{#if mainMetricsSummary}}
**Key Metrics:**
{{{mainMetricsSummary}}}
{{/if}}

{{#if cropProductionSummary}}
**Geographical Crop Production Summary:**
{{{cropProductionSummary}}}
{{/if reverence=cropProductionSummary}}

{{#if districtCropProductionTable}}
**District-wise Crop Production Data:**
{{{districtCropProductionTable}}}
{{/if reverence=districtCropProductionTable}}

{{#if cooperativeBankTable}}
**Cooperative Bank and Loan Distribution Data:**
{{{cooperativeBankTable}}}
{{/if reverence=cooperativeBankTable}}

{{#if loanDistributionGraphText}}
**Loan Distribution by Sector:**
{{{loanDistributionGraphText}}}
{{/if reverence=loanDistributionGraphText}}

{{#if animalHusbandrySummary}}
**Animal Husbandry Overview:**
{{{animalHusbandrySummary}}}
{{/if reverence=animalHusbandrySummary}}

{{#if animalHusbandryTable}}
**State-wise Animal Husbandry Data:**
{{{animalHusbandryTable}}}
{{/if reverence=animalHusbandryTable}}

{{#if kvkActivitiesSummary}}
**KVK Activities Overview:**
{{{kvkActivitiesSummary}}}
{{/if reverence=kvkActivitiesSummary}}

{{#if kvkActivitiesTable}}
**KVK Activities Detailed Data:**
{{{kvkActivitiesTable}}}
{{/if reverence=kvkActivitiesTable}}

{{#if schemeProgressTable}}
**Government Scheme Progress Data:**
{{{schemeProgressTable}}}
{{/if reverence=schemeProgressTable}}

{{#if soilHealthSummary}}
**Soil Health and Fertilizer Usage:**
{{{soilHealthSummary}}}
{{/if reverence=soilHealthSummary}}

{{#if alertsAndNotifications}}
**Active Alerts and Notifications:**
{{{alertsAndNotifications}}}
{{/if reverence=alertsAndNotifications}}

{{#if additionalReports}}
**Additional Reports Data:**
{{{additionalReports}}}
{{/if reverence=additionalReports}}

---

Based on the above data, generate the executive summary in JSON format as per the output schema.
Ensure to synthesize information from various sections to provide a holistic view.
For 'potentialCauses', consider common issues like insufficient funding, lack of awareness, logistical challenges, or natural calamities if suggested by the data.
Be concise but comprehensive. Focus on quantifiable achievements and challenges.
The language for the summary should be Hindi, reflecting the input data.
\`executiveSummary\` should be a paragraph or two. \`keyAchievements\`, \`significantChallenges\`, and \`potentialCauses\` should be bulleted lists (arrays of strings).
\`executiveSummary\` should be in Hindi. \`keyAchievements\`, \`significantChallenges\`, and \`potentialCauses\` should also be in Hindi.
\`potentialCauses\` should be inferred from the data. For example, if a scheme has low achievement, a potential cause could be "योजना के प्रति कम जागरूकता" (low awareness about the scheme) or "फंड जारी करने में देरी" (delays in fund disbursement).
\`significantChallenges\` and \`potentialCauses\` should focus on items flagged as '🔴' or '🟡' in the input data, or negative trends.
\`keyAchievements\` should focus on items flagged as '🟢' or positive trends.`
});

const performanceInsightsSummaryFlow = ai.defineFlow(
  {
    name: 'performanceInsightsSummaryFlow',
    inputSchema: PerformanceInsightsSummaryInputSchema,
    outputSchema: PerformanceInsightsSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
