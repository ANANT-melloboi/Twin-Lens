'use server';
/**
 * @fileOverview Generates a ChatGPT prompt based on two input images.
 *
 * - generateChatGptPrompt - A function that generates a ChatGPT prompt based on two images.
 * - GenerateChatGptPromptInput - The input type for the generateChatGptPrompt function.
 * - GenerateChatGptPromptOutput - The return type for the generateChatGptPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateChatGptPromptInputSchema = z.object({
  image1DataUri: z
    .string()
    .describe(
      "The first image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  image2DataUri: z
    .string()
    .describe(
      "The second image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateChatGptPromptInput = z.infer<typeof GenerateChatGptPromptInputSchema>;

const GenerateChatGptPromptOutputSchema = z.object({
  chatGptPrompt: z
    .string()
    .describe('A prompt suitable for use with ChatGPT to describe the images.'),
});
export type GenerateChatGptPromptOutput = z.infer<typeof GenerateChatGptPromptOutputSchema>;

export async function generateChatGptPrompt(
  input: GenerateChatGptPromptInput
): Promise<GenerateChatGptPromptOutput> {
  return generateChatGptPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateChatGptPromptPrompt',
  input: {schema: GenerateChatGptPromptInputSchema},
  output: {schema: GenerateChatGptPromptOutputSchema},
  prompt: `You are an expert prompt engineer. You will generate a concise yet detailed prompt for ChatGPT based on two images provided.

  The goal is to create a prompt that instructs ChatGPT to analyze and compare the two images, highlighting their similarities, differences, and any other relevant insights.

  The prompt should encourage ChatGPT to provide a comprehensive description of each image individually, before comparing them.

  Here are the images:

  Image 1: {{media url=image1DataUri}}
  Image 2: {{media url=image2DataUri}}

  Now, generate the prompt for ChatGPT:
`,
});

const generateChatGptPromptFlow = ai.defineFlow(
  {
    name: 'generateChatGptPromptFlow',
    inputSchema: GenerateChatGptPromptInputSchema,
    outputSchema: GenerateChatGptPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
