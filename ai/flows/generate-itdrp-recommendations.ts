'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating ITDRP recommendations based on a gap analysis report.
 *
 * - generateITDRPRecommendations - A function that generates ITDRP recommendations.
 * - GenerateITDRPRecommendationsInput - The input type for the generateITDRPRecommendations function.
 * - GenerateITDRPRecommendationsOutput - The return type for the generateITDRPRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateITDRPRecommendationsInputSchema = z.object({
  gapAnalysisReport: z
    .string()
    .describe('The gap analysis report of the IT Disaster Recovery Plan.'),
});
export type GenerateITDRPRecommendationsInput = z.infer<
  typeof GenerateITDRPRecommendationsInputSchema
>;

const GenerateITDRPRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('The AI-powered recommendations for improving the ITDRP.'),
});
export type GenerateITDRPRecommendationsOutput = z.infer<
  typeof GenerateITDRPRecommendationsOutputSchema
>;

export async function generateITDRPRecommendations(
  input: GenerateITDRPRecommendationsInput
): Promise<GenerateITDRPRecommendationsOutput> {
  return generateITDRPRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateITDRPRecommendationsPrompt',
  input: {schema: GenerateITDRPRecommendationsInputSchema},
  output: {schema: GenerateITDRPRecommendationsOutputSchema},
  prompt: `You are a security consultant specializing in IT Disaster Recovery Plans.

  Based on the following gap analysis report, provide specific and actionable recommendations for improving the ITDRP, backup procedures, and infrastructure.

  Gap Analysis Report:
  {{gapAnalysisReport}}`,
});

const generateITDRPRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateITDRPRecommendationsFlow',
    inputSchema: GenerateITDRPRecommendationsInputSchema,
    outputSchema: GenerateITDRPRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
