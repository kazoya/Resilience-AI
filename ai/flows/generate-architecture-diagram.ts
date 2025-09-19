'use server';

/**
 * @fileOverview A disaster recovery architecture diagram generator.
 *
 * - generateArchitectureDiagram - A function that handles the diagram generation process.
 * - GenerateArchitectureDiagramInput - The input type for the generateArchitectureDiagram function.
 * - GenerateArchitectureDiagramOutput - The return type for the generateArchitectureDiagram function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateArchitectureDiagramInputSchema = z.object({
  requirements: z
    .string()
    .describe(
      'High-level requirements for the disaster recovery architecture, including details about external connectivity integrations and secure operational environments.'
    ),
});
export type GenerateArchitectureDiagramInput = z.infer<
  typeof GenerateArchitectureDiagramInputSchema
>;

const GenerateArchitectureDiagramOutputSchema = z.object({
  diagramDescription: z
    .string()
    .describe('A detailed description of the generated architecture diagram.'),
  diagramUrl: z
    .string()
    .describe(
      'A URL or data URI containing the generated architecture diagram image.'
    ),
});
export type GenerateArchitectureDiagramOutput = z.infer<
  typeof GenerateArchitectureDiagramOutputSchema
>;

export async function generateArchitectureDiagram(
  input: GenerateArchitectureDiagramInput
): Promise<GenerateArchitectureDiagramOutput> {
  return generateArchitectureDiagramFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateArchitectureDiagramPrompt',
  input: {schema: GenerateArchitectureDiagramInputSchema},
  output: {schema: GenerateArchitectureDiagramOutputSchema},
  prompt: `You are an expert solutions architect specializing in disaster recovery.

You will generate an architecture diagram based on the requirements provided.
The diagram should include external connectivity integrations and secure operational environments.

Requirements: {{{requirements}}}

Ensure the architecture is optimized for both partial and complete system failures.
Consider integrating AI/ML techniques for proactive disaster recovery management.
Propose detailed architectural diagrams of the disaster recovery site showing external connectivity integrations (e.g., central banks, external payment systems), ensuring security and operational equivalency to production environments.
Recommend manual and automated disaster recovery mechanisms to achieve predefined real-time operational targets (max two hours).

Output a detailed description of the diagram and a URL or data URI containing the diagram image.
`,
});

const generateArchitectureDiagramFlow = ai.defineFlow(
  {
    name: 'generateArchitectureDiagramFlow',
    inputSchema: GenerateArchitectureDiagramInputSchema,
    outputSchema: GenerateArchitectureDiagramOutputSchema,
  },
  async input => {
    const {text} = await ai.generate({
      prompt: `Based on the requirements: ${input.requirements}, generate a prompt suitable for generating an architectural diagram. The prompt should clearly define the key components, connections, and security considerations of the disaster recovery architecture.`,
    });

    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: text,
    });

    const diagramDescription = text ?? 'Generated disaster recovery architecture diagram.';
    const diagramUrl = media.url ?? '';

    return {
      diagramDescription,
      diagramUrl,
    };
  }
);
