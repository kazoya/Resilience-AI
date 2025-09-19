// src/ai/flows/design-secure-backup-solution.ts
'use server';
/**
 * @fileOverview AI agent that helps security engineers design an isolated secure backup solution.
 *
 * - designSecureBackupSolution - A function that handles the design process.
 * - DesignSecureBackupSolutionInput - The input type for the designSecureBackupSolution function.
 * - DesignSecureBackupSolutionOutput - The return type for the designSecureBackupSolution function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DesignSecureBackupSolutionInputSchema = z.object({
  description: z
    .string()
    .describe(
      'A description of the critical data that needs to be backed up, and any existing backup procedures.'
    ),
  retentionPeriodMonths: z
    .number()
    .describe(
      'The number of months the backups should be retained for, for compliance purposes.'
    ),
  encryptionRequirements: z
    .string()
    .describe(
      'Any encryption requirements for the backups, such as specific algorithms or key management practices.'
    ),
  accessControlRequirements: z
    .string()
    .describe(
      'Any access control requirements for the backups, such as which personnel should have access and under what conditions.'
    ),
});
export type DesignSecureBackupSolutionInput = z.infer<typeof DesignSecureBackupSolutionInputSchema>;

const DesignSecureBackupSolutionOutputSchema = z.object({
  solutionOverview: z.string().describe('An overview of the secure backup solution.'),
  retentionStrategy: z
    .string()
    .describe('A detailed retention strategy, including schedules and rotation.'),
  encryptionDetails: z.string().describe('Details about the encryption methods used.'),
  accessControlDetails: z
    .string()
    .describe('Details about the access control mechanisms and policies.'),
});
export type DesignSecureBackupSolutionOutput = z.infer<typeof DesignSecureBackupSolutionOutputSchema>;

export async function designSecureBackupSolution(
  input: DesignSecureBackupSolutionInput
): Promise<DesignSecureBackupSolutionOutput> {
  return designSecureBackupSolutionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'designSecureBackupSolutionPrompt',
  input: {schema: DesignSecureBackupSolutionInputSchema},
  output: {schema: DesignSecureBackupSolutionOutputSchema},
  prompt: `You are an expert security engineer specializing in designing secure backup solutions.

You will use the provided information to design an isolated secure backup solution, focusing on data protection against ransomware, malware, and insider threats. Consider retention periods, encryption strategies, and access controls. Provide detailed recommendations.

Description of data and existing procedures: {{{description}}}
Retention period (months): {{{retentionPeriodMonths}}}
Encryption requirements: {{{encryptionRequirements}}}
Access control requirements: {{{accessControlRequirements}}}`,
});

const designSecureBackupSolutionFlow = ai.defineFlow(
  {
    name: 'designSecureBackupSolutionFlow',
    inputSchema: DesignSecureBackupSolutionInputSchema,
    outputSchema: DesignSecureBackupSolutionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
