'use server';

/**
 * @fileOverview Provides projected energy bill estimates based on current usage patterns.
 *
 * - energyConsumptionForecasts - A function that handles the energy consumption forecasts process.
 * - EnergyConsumptionForecastsInput - The input type for the energyConsumptionForecasts function.
 * - EnergyConsumptionForecastsOutput - The return type for the energyConsumptionForecasts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnergyConsumptionForecastsInputSchema = z.object({
  historicalData: z
    .string()
    .describe(
      'Historical energy consumption data in JSON format, including timestamps and usage values.'
    ),
  currentUsagePatterns: z
    .string()
    .describe(
      'Current energy usage patterns in JSON format, including device-specific consumption.'
    ),
});
export type EnergyConsumptionForecastsInput = z.infer<
  typeof EnergyConsumptionForecastsInputSchema
>;

const EnergyConsumptionForecastsOutputSchema = z.object({
  projectedBillEstimate: z
    .number()
    .describe('The projected energy bill estimate for the next billing cycle.'),
  potentialSavings: z
    .string()
    .describe(
      'Suggestions and estimated savings for reducing energy consumption.'
    ),
});
export type EnergyConsumptionForecastsOutput = z.infer<
  typeof EnergyConsumptionForecastsOutputSchema
>;

export async function energyConsumptionForecasts(
  input: EnergyConsumptionForecastsInput
): Promise<EnergyConsumptionForecastsOutput> {
  return energyConsumptionForecastsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'energyConsumptionForecastsPrompt',
  input: {schema: EnergyConsumptionForecastsInputSchema},
  output: {schema: EnergyConsumptionForecastsOutputSchema},
  prompt: `You are an AI assistant specialized in energy consumption forecasting.

  Based on the historical energy consumption data and current usage patterns provided, you will project the energy bill estimate for the next billing cycle and suggest potential savings.

  Historical Data: {{{historicalData}}}
  Current Usage Patterns: {{{currentUsagePatterns}}}

  Projected Bill Estimate: Provide a numerical estimate for the next energy bill.
  Potential Savings: Suggest specific actions to reduce energy consumption and estimate the potential savings.
`,
});

const energyConsumptionForecastsFlow = ai.defineFlow(
  {
    name: 'energyConsumptionForecastsFlow',
    inputSchema: EnergyConsumptionForecastsInputSchema,
    outputSchema: EnergyConsumptionForecastsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
