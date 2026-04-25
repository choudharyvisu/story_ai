"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useStudio } from "@/lib/studio-context";

export default function SignupPage() {
  const { signIn, busyAction } = useStudio();
  const router = useRouter();
  const [email, setEmail] = useState("creator@texttovideo.studio");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await signIn(email);
    router.push("/app");
  }

  return (
    <main className="grid min-h-screen place-items-center px-6 py-12">
      <Card className="w-full max-w-md p-8">
        <Logo />
        <h1 className="mt-8 font-display text-4xl">Create your studio</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Start with a premium creator workspace, seeded demo data, and a fully mapped text-to-video workflow.
        </p>
        <form className="mt-8 space-y-4" onSubmit={onSubmit}>
          <Input placeholder="Full name" defaultValue="Kush Sharma" />
          <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          <Button className="w-full" type="submit" disabled={busyAction === "sign-in"}>
            {busyAction === "sign-in" ? "Creating account..." : "Create account"}
          </Button>
        </form>
      </Card>
    </main>
  );
}
