'use server';

/**
 * @fileOverview AI-powered pricing recommendation flow for artisans.
 *
 * - suggestPricingRecommendations - A function that provides pricing recommendations for artisan products.
 * - SuggestPricingRecommendationsInput - The input type for the suggestPricingRecommendations function.
 * - SuggestPricingRecommendationsOutput - The return type for the suggestPricingRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPricingRecommendationsInputSchema = z.object({
  materialCost: z
    .number()
    .describe('The total cost of materials used to create the product.'),
  workingHours: z.number().describe('The number of hours spent creating the product.'),
  targetProfitMargin: z
    .number()
    .describe('The desired profit margin percentage.'),
  productDescription: z.string().describe('A description of the product.'),
  marketComparisonData: z.string().optional().describe('Market data for similar products.'),
});
export type SuggestPricingRecommendationsInput = z.infer<
  typeof SuggestPricingRecommendationsInputSchema
>;

const SuggestPricingRecommendationsOutputSchema = z.object({
  recommendedPriceRange: z
    .object({
      min: z.number().describe('The minimum recommended price.'),
      max: z.number().describe('The maximum recommended price.'),
    })
    .describe('The recommended price range for the product.'),
  priceBreakdown: z
    .object({
      material: z.number().describe('The percentage of the price attributed to materials.'),
      labor: z.number().describe('The percentage of the price attributed to labor.'),
      platformFee: z.number().describe('The percentage of the price attributed to platform fees.'),
      profit: z.number().describe('The percentage of the price attributed to profit.'),
    })
    .describe('A breakdown of the price components.'),
  marketComparison:
    z.string()
      .describe('A comparison of the recommended price to similar products on the market.')
    .optional(),
  brandMarkupComparison:
    z.string()
      .describe('A comparison of the potential brand markup for the product.')
    .optional(),
});
export type SuggestPricingRecommendationsOutput = z.infer<
  typeof SuggestPricingRecommendationsOutputSchema
>;

export async function suggestPricingRecommendations(
  input: SuggestPricingRecommendationsInput
): Promise<SuggestPricingRecommendationsOutput> {
  return suggestPricingRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPricingRecommendationsPrompt',
  input: {schema: SuggestPricingRecommendationsInputSchema},
  output: {schema: SuggestPricingRecommendationsOutputSchema},
  prompt: `You are an AI pricing assistant for artisans. Given the following information about an artisan\'s product, recommend a fair price range that maximizes profit while remaining competitive.\n\nProduct Description: {{{productDescription}}}\nMaterial Cost: {{{materialCost}}}\nWorking Hours: {{{workingHours}}}\nTarget Profit Margin: {{{targetProfitMargin}}}\nMarket Comparison Data: {{{marketComparisonData}}}\n\nConsider the cost of materials, labor, desired profit margin, and market comparison data when recommending a price range. Provide a breakdown of the price components (material, labor, platform fee, profit) as percentages.\n\nOutput the recommended price range, price breakdown, market comparison, and brand markup comparison in JSON format.\n\nFollow the schema provided in the output schema. Make sure that the \'recommendedPriceRange\' object contains realistic min and max values that represents a good range.\nAlso, make sure the priceBreakdown values are in percentages and add up to 100.`
});

const suggestPricingRecommendationsFlow = ai.defineFlow(
  {
    name: 'suggestPricingRecommendationsFlow',
    inputSchema: SuggestPricingRecommendationsInputSchema,
    outputSchema: SuggestPricingRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);






































































