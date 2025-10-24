'use server';

/**
 * @fileOverview A flow to analyze the similarity between two images.
 *
 * - analyzeImageSimilarity - A function that analyzes the similarity between two images.
 * - AnalyzeImageSimilarityInput - The input type for the analyzeImageSimilarity function.
 * - AnalyzeImageSimilarityOutput - The return type for the analyzeImageSimilarity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeImageSimilarityInputSchema = z.object({
  image1DataUri: z
    .string()
    .describe(
      'The first image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
  image2DataUri: z
    .string()
    .describe(
      'The second image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type AnalyzeImageSimilarityInput = z.infer<typeof AnalyzeImageSimilarityInputSchema>;

const AnalyzeImageSimilarityOutputSchema = z.object({
  similarityAnalysis: z.string().describe('A detailed analysis of the similarities between the two images, highlighting key matching attributes and providing similarity metrics.'),
  chatGPTPrompt: z.string().describe('A prompt that can be used with ChatGPT to get further descriptions of the images.'),
});
export type AnalyzeImageSimilarityOutput = z.infer<typeof AnalyzeImageSimilarityOutputSchema>;

export async function analyzeImageSimilarity(input: AnalyzeImageSimilarityInput): Promise<AnalyzeImageSimilarityOutput> {
  return analyzeImageSimilarityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeImageSimilarityPrompt',
  input: {schema: AnalyzeImageSimilarityInputSchema},
  output: {schema: AnalyzeImageSimilarityOutputSchema},
  prompt: `You are an AI expert in analyzing images and determining their similarities.

You will receive two images. Analyze the images and determine their similarities. Highlight key matching attributes and provide similarity metrics such as percentages where possible.

Also generate a ChatGPT prompt based on the uploaded images so the user can get further descriptions from ChatGPT.

Image 1: {{media url=image1DataUri}}
Image 2: {{media url=image2DataUri}}

Output the analysis in a format that is easy to digest, showing the key similarity insights with percentage metrics.
`,
});

const analyzeImageSimilarityFlow = ai.defineFlow(
  {
    name: 'analyzeImageSimilarityFlow',
    inputSchema: AnalyzeImageSimilarityInputSchema,
    outputSchema: AnalyzeImageSimilarityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
