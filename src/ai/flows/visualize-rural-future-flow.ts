'use server';
/**
 * @fileOverview A Genkit flow for visualizing the future of rural development.
 * Uses Imagen 4 to generate visual projections of successful initiatives.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const VisualizeRuralFutureInputSchema = z.object({
  topic: z.string().describe('The topic to visualize (e.g., "Modern Wheat Farming", "Digital PACS Bank", "Veterinary Hospital").'),
  region: z.string().describe('The region or context (e.g., "Uttar Pradesh", "Rural Village").'),
});
export type VisualizeRuralFutureInput = z.infer<typeof VisualizeRuralFutureInputSchema>;

const VisualizeRuralFutureOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image.'),
  description: z.string().describe('A description of what the visualization represents.'),
});
export type VisualizeRuralFutureOutput = z.infer<typeof VisualizeRuralFutureOutputSchema>;

export async function visualizeRuralFuture(input: VisualizeRuralFutureInput): Promise<VisualizeRuralFutureOutput> {
  return visualizeRuralFutureFlow(input);
}

const visualizeRuralFutureFlow = ai.defineFlow(
  {
    name: 'visualizeRuralFutureFlow',
    inputSchema: VisualizeRuralFutureInputSchema,
    outputSchema: VisualizeRuralFutureOutputSchema,
  },
  async (input) => {
    const prompt = `A cinematic, highly detailed photograph showing the future of rural development in India. Topic: ${input.topic} in ${input.region}. Digital farming tools, green fields, modern cooperative infrastructure, smiling farmers, 8k resolution, optimistic atmosphere.`;
    
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: prompt,
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate visualization image.');
    }

    return {
      imageUrl: media.url,
      description: `Future visualization of ${input.topic} in ${input.region}.`,
    };
  }
);
