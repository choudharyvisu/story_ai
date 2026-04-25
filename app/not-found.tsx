import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-md rounded-[32px] border bg-card p-10 text-center shadow-soft">
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Lost in the timeline</p>
        <h1 className="mt-4 font-display text-4xl">This page is off the storyboard.</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          The route you opened does not exist in this build. Head back to the studio and keep the video moving.
        </p>
        <Button className="mt-8" href="/">
          Return Home
        </Button>
      </div>
    </main>
  );
}
