'use server';

/**
 * @fileOverview Generates a business plan for an artisan's product using AI.
 *
 * - generateBusinessPlan - A function that handles the business plan generation process.
 * - GenerateBusinessPlanInput - The input type for the generateBusinessPlan function.
 * - GenerateBusinessPlanOutput - The return type for the generateBusinessPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBusinessPlanInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  productDescription: z.string().describe('A detailed description of the product.'),
  fundingNeeded: z.number().describe('The amount of funding needed in Rupiah.'),
  timeline: z.number().describe('The timeline for the project in months.'),
  targetMarket: z
    .enum(['Domestic', 'International', 'Both'])
    .describe('The target market for the product.'),
  productionCapacityPerMonth: z
    .number()
    .describe('The estimated production capacity per month.'),
});
export type GenerateBusinessPlanInput = z.infer<typeof GenerateBusinessPlanInputSchema>;

const GenerateBusinessPlanOutputSchema = z.object({
  executiveSummary: z.string().describe('A summary of the business plan.'),
  marketAnalysis: z.string().describe('An analysis of the target market.'),
  financialProjections: z.string().describe('Financial projections for the project.'),
  cashFlowForecast: z.string().describe('A cash flow forecast for the project.'),
  breakEvenAnalysis: z.string().describe('A break-even analysis for the project.'),
  riskAssessment: z.string().describe('A risk assessment for the project.'),
  marketingPlan: z.string().describe('A marketing plan for the product.'),
  productionTimeline: z.string().describe('A production timeline for the product.'),
  roiCalculator: z.string().describe('An ROI calculator for investors.'),
});
export type GenerateBusinessPlanOutput = z.infer<typeof GenerateBusinessPlanOutputSchema>;

export async function generateBusinessPlan(
  input: GenerateBusinessPlanInput
): Promise<GenerateBusinessPlanOutput> {
  return generateBusinessPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBusinessPlanPrompt',
  input: {schema: GenerateBusinessPlanInputSchema},
  output: {schema: GenerateBusinessPlanOutputSchema},
  prompt: `You are an AI assistant that helps artisans create professional business plans.

  Based on the following information about the artisan\'s product, generate a comprehensive business plan:

  Product Name: {{{productName}}}
  Product Description: {{{productDescription}}}
  Funding Needed (Rupiah): {{{fundingNeeded}}}
  Timeline (Months): {{{timeline}}}
  Target Market: {{{targetMarket}}}
  Production Capacity Per Month: {{{productionCapacityPerMonth}}}

  The business plan should include the following sections:

  - Executive Summary: A brief overview of the product and the business plan.
  - Market Analysis: An analysis of the target market, including market size, trends, and competition.
  - Financial Projections: Projected revenue, expenses, and profits for the next 3-5 years.
  - Cash Flow Forecast: A month-by-month cash flow forecast for the first year.
  - Break-Even Analysis: An analysis of the break-even point for the product.
  - Risk Assessment: An assessment of the potential risks and challenges facing the business.
  - Marketing Plan: A plan for marketing the product to the target market.
  - Production Timeline: A timeline for producing the product.
  - ROI Calculator: A tool for investors to calculate the potential return on investment.

  Please provide a detailed and well-structured business plan that is suitable for presentation to potential investors. Adhere to industry best practices and use clear, concise language.
  `,
});

const generateBusinessPlanFlow = ai.defineFlow(
  {
    name: 'generateBusinessPlanFlow',
    inputSchema: GenerateBusinessPlanInputSchema,
    outputSchema: GenerateBusinessPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
