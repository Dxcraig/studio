'use server';

/**
 * @fileOverview An AI agent that analyzes sensor data to distinguish between intentional movements and actual falls.
 *
 * - analyzeFallResponse - A function that analyzes sensor data and determines if a fall is likely.
 * - FallResponseInput - The input type for the analyzeFallResponse function.
 * - FallResponseOutput - The return type for the analyzeFallResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FallResponseInputSchema = z.object({
  sensorData: z.string().describe('A stringified JSON array containing historical sensor data, including accelerometer and gyroscope readings.'),
});
export type FallResponseInput = z.infer<typeof FallResponseInputSchema>;

const FallResponseOutputSchema = z.object({
  isFall: z.boolean().describe('Whether or not the sensor data indicates a likely fall.'),
  confidence: z.number().describe('A value between 0 and 1 indicating the confidence level of the fall detection.'),
  reason: z.string().describe('A human-readable explanation of why the system believes a fall occurred or did not occur.'),
});
export type FallResponseOutput = z.infer<typeof FallResponseOutputSchema>;

export async function analyzeFallResponse(input: FallResponseInput): Promise<FallResponseOutput> {
  return analyzeFallResponseFlow(input);
}

const analyzeFallResponseFlow = ai.defineFlow(
  {
    name: 'analyzeFallResponseFlow',
    inputSchema: FallResponseInputSchema,
    outputSchema: FallResponseOutputSchema,
  },
  async input => {
    const prompt = ai.definePrompt({
        name: 'fallResponsePrompt',
        input: {schema: FallResponseInputSchema},
        output: {schema: FallResponseOutputSchema},
        prompt: `You are an expert in analyzing sensor data to detect falls. You will be provided with a series of sensor readings, and your task is to determine whether the data indicates a fall has occurred.

        Consider the following factors:
            - Sudden changes in acceleration
            - Impact forces
            - Changes in orientation
            - Lack of movement after the event

        Based on the analysis of these factors, determine if the sensor data indicates a likely fall. Provide a confidence score between 0 and 1.  Also, include a brief explanation of your reasoning.

        Sensor Data: {{{sensorData}}}
        `,
    });

    try {
      const {output} = await prompt(input);
      return output!;
    } catch (e) {
      console.error('Error during fall response analysis:', e);
      return {
        isFall: false,
        confidence: 0.0,
        reason: 'An error occurred during analysis.',
      };
    }
  }
);