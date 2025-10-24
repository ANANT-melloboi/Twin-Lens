import { Layers } from "lucide-react";

export function Header() {
  return (
    <header className="py-12 px-4 text-center">
      <div className="flex items-center justify-center gap-3">
        <Layers className="h-10 w-10 text-primary" />
        <h1 className="font-headline text-5xl font-bold tracking-tight text-foreground">
          Twin Lens
        </h1>
      </div>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground font-body">
        Upload two images to discover their similarities and generate descriptive
        AI prompts.
      </p>
    </header>
  );
}
