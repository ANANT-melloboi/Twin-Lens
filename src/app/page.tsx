"use client";

import { useState, useEffect, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Clipboard, Loader2, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { handleAnalysis } from "./actions";
import { ImageUploader } from "@/components/image-uploader";
import { Header } from "@/components/header";
import { Separator } from "@/components/ui/separator";

const initialState: {
  data: { similarityAnalysis: string; chatGPTPrompt: string } | null;
  error: string | null;
} = {
  data: null,
  error: null,
};

function SubmitButton({ bothImagesUploaded }: { bothImagesUploaded: boolean }) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      size="lg"
      disabled={!bothImagesUploaded || pending}
      className="w-full max-w-xs mx-auto"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Analyze Similarity
        </>
      )}
    </Button>
  );
}

export default function Home() {
  const [state, formAction] = useActionState(handleAnalysis, initialState);
  const [image1, setImage1] = useState<string | null>(null);
  const [image2, setImage2] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard!",
      description: "You can now paste the prompt in ChatGPT.",
    });
  };

  const bothImagesUploaded = !!image1 && !!image2;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 pb-16">
        <form action={formAction} className="space-y-8">
          <input type="hidden" name="image1" value={image1 || ""} />
          <input type="hidden" name="image2" value={image2 || ""} />

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ImageUploader onImageUpload={setImage1} title="First Image" />
              <ImageUploader onImageUpload={setImage2} title="Second Image" />
            </div>
          </div>


          <div className="text-center">
            <SubmitButton bothImagesUploaded={bothImagesUploaded} />
          </div>
        </form>

        {state.data && (
          <div className="mt-12 space-y-8 animate-in fade-in-50 duration-500">
            <Separator />
            <h2 className="text-3xl font-headline text-center font-bold">
              Analysis Results
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Similarity Analysis</CardTitle>
                  <CardDescription>
                    AI-powered insights into the two images.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm font-body text-foreground whitespace-pre-wrap leading-relaxed">
                    {state.data.similarityAnalysis}
                  </div>
                </CardContent>
              </Card>

              <Card className="h-full">
                <CardHeader>
                  <CardTitle>ChatGPT Prompt</CardTitle>
                  <CardDescription>
                    Use this prompt for further exploration with ChatGPT.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted/50 p-4 rounded-md border text-sm font-code text-muted-foreground">
                    <p>{state.data.chatGPTPrompt}</p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => handleCopy(state.data.chatGPTPrompt || "")}
                  >
                    <Clipboard className="mr-2 h-4 w-4" />
                    Copy Prompt
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
