"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useStudio } from "@/lib/studio-context";

export default function LoginPage() {
  const { signIn, busyAction } = useStudio();
  const [email, setEmail] = useState("kush@texttovideo.studio");
  const router = useRouter();

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await signIn(email);
    router.push("/app");
  }

  return (
    <main className="grid min-h-screen place-items-center px-6 py-12">
      <Card className="w-full max-w-md p-8">
        <Logo />
        <h1 className="mt-8 font-display text-4xl">Welcome back</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Sign in to access your projects, credits, render queue, and creator workspace.
        </p>
        <form className="mt-8 space-y-4" onSubmit={onSubmit}>
          <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          <Button className="w-full" type="submit" disabled={busyAction === "sign-in"}>
            {busyAction === "sign-in" ? "Signing in..." : "Log in"}
          </Button>
        </form>
        <p className="mt-6 text-sm text-muted-foreground">
          New here? <a href="/signup" className="font-semibold text-primary">Create an account</a>
        </p>
      </Card>
    </main>
  );
}
