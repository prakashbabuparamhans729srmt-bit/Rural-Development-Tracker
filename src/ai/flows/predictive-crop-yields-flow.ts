'use server';
/**
 * @fileOverview A Genkit flow for predicting crop yields based on various agricultural data.
 *
 * - predictiveCropYields - A function that handles the crop yield prediction process.
 * - PredictiveCropYieldsInput - The input type for the predictiveCropYields function.
 * - PredictiveCropYieldsOutput - The return type for the predictiveCropYields function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const PredictiveCropYieldsInputSchema = z.object({
  district: z.string().describe('The specific district for which crop yield prediction is requested.'),
  cropType: z.string().describe('The type of crop for which the yield is to be predicted (e.g., "Wheat", "Rice", "Sugarcane").'),
  season: z.string().describe('The upcoming agricultural season (e.g., "Kharif", "Rabi", "Zaid").'),
  historicalYieldData: z.array(z.object({
    year: z.number().describe('Year of the historical data.'),
    yield: z.number().describe('Actual yield for that year.'),
    unit: z.string().describe('Unit of the yield (e.g., "metric tons per hectare", "quintals per acre").')
  })).describe('An array of historical yield data for the specified crop in the district, including year, yield, and unit.'),
  weatherForecast: z.string().describe('A summary of the upcoming season\u0027s weather forecast, including expected rainfall, temperature ranges, and humidity levels.'),
  resourceAllocationDetails: z.string().describe('Detailed information on resource allocation for the upcoming season, such as fertilizer usage plan, irrigation schedule, quality of seeds, and labor availability.'),
  pestAndDiseaseHistory: z.string().optional().describe('Past records of common pest infestations or disease outbreaks observed for this crop in the specified region and their severity.')
});
export type PredictiveCropYieldsInput = z.infer<typeof PredictiveCropYieldsInputSchema>;

// Output Schema
const PredictiveCropYieldsOutputSchema = z.object({
  predictedYield: z.number().describe('The AI-predicted crop yield for the upcoming season, expressed as a numerical value.'),
  yieldUnit: z.string().describe('The unit of the predicted yield (e.g., "metric tons per hectare", "quintals per acre").'),
  confidenceScore: z.number().min(0).max(100).describe('A confidence level score (0-100%) indicating the reliability of the prediction.'),
  riskFactors: z.array(z.object({
    factor: z.string().describe('Description of the potential risk factor (e.g., "Drought", "Pest Outbreak", "Market Price Drop", "Excessive Rainfall").'),
    likelihood: z.enum(['Low', 'Medium', 'High']).describe('The likelihood of this risk factor occurring.'),
    impact: z.enum(['Low', 'Medium', 'High']).describe('The potential impact on crop yield if this risk factor materializes.'),
    mitigationSuggestion: z.string().describe('A brief suggestion or action to mitigate the identified risk.')
  })).describe('An array of potential risk factors that could affect the predicted yield, including their likelihood, impact, and mitigation suggestions.'),
  recommendations: z.array(z.string().describe('Actionable recommendations to optimize crop yield and effectively mitigate identified risks for the upcoming season.'))
});
export type PredictiveCropYieldsOutput = z.infer<typeof PredictiveCropYieldsOutputSchema>;

// Wrapper function for the flow
export async function predictiveCropYields(input: PredictiveCropYieldsInput): Promise<PredictiveCropYieldsOutput> {
  return predictiveCropYieldsFlow(input);
}

// Define the prompt
const prompt = ai.definePrompt({
  name: 'predictiveCropYieldsPrompt',
  input: { schema: PredictiveCropYieldsInputSchema },
  output: { schema: PredictiveCropYieldsOutputSchema },
  prompt: `You are an expert agricultural scientist and data analyst. Your task is to predict the crop yield for a specific district and crop, considering historical data, weather forecasts, and resource allocation. Also, identify potential risk factors and provide actionable recommendations.\n\nHere is the data for your analysis:\n\nDistrict: {{{district}}}\nCrop Type: {{{cropType}}}\nUpcoming Season: {{{season}}}\n\nHistorical Yield Data:\n{{#each historicalYieldData}}\n- Year {{year}}: {{yield}} {{unit}}\n{{/each}}\n\nWeather Forecast for Upcoming Season: {{{weatherForecast}}}\n\nResource Allocation Details for Upcoming Season: {{{resourceAllocationDetails}}}\n\n{{#if pestAndDiseaseHistory}}\nPast Pest and Disease History: {{{pestAndDiseaseHistory}}}\n{{/if}}\n\nBased on the above information, perform the following:\n1. Predict the crop yield for the upcoming season in the specified unit.\n2. Provide a confidence score (0-100%) for your prediction.\n3. Identify potential risk factors (e.g., drought, excessive rain, pest outbreaks, market fluctuations) that could affect the predicted yield. For each risk factor, describe it, estimate its likelihood (Low, Medium, High), its potential impact on yield (Low, Medium, High), and suggest a brief mitigation strategy.\n4. Offer actionable recommendations to agricultural officers and farmers to optimize the yield and mitigate the identified risks.\n\nFormat your response as a JSON object strictly following the provided output schema. Ensure all fields are populated correctly.\n`
});

// Define the Genkit flow
const predictiveCropYieldsFlow = ai.defineFlow(
  {
    name: 'predictiveCropYieldsFlow',
    inputSchema: PredictiveCropYieldsInputSchema,
    outputSchema: PredictiveCropYieldsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
        throw new Error("Prompt did not return any output.");
    }
    return output;
  }
);
