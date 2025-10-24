'use server';

import { analyzeImageSimilarity, AnalyzeImageSimilarityOutput } from "@/ai/flows/analyze-image-similarity";
import { z } from "zod";

const schema = z.object({
  image1: z.string().min(1, { message: "First image is required." }),
  image2: z.string().min(1, { message: "Second image is required." }),
});

export async function handleAnalysis(
  prevState: any,
  formData: FormData
): Promise<{ data: AnalyzeImageSimilarityOutput | null; error: string | null; }> {
  try {
    const validatedData = schema.safeParse({
      image1: formData.get("image1"),
      image2: formData.get("image2"),
    });

    if (!validatedData.success) {
      return { data: null, error: validatedData.error.issues.map(i => i.message).join(' ') };
    }

    const { image1, image2 } = validatedData.data;

    if (!image1.startsWith('data:image/') || !image2.startsWith('data:image/')) {
        return { data: null, error: 'Invalid image format. Please ensure both images are uploaded correctly.' }
    }
    
    const result = await analyzeImageSimilarity({
      image1DataUri: image1,
      image2DataUri: image2,
    });

    if (!result || !result.similarityAnalysis || !result.chatGPTPrompt) {
      return { data: null, error: "The AI failed to return a valid analysis. Please try again." };
    }

    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
    return { data: null, error: `An error occurred during analysis: ${errorMessage}` };
  }
}
