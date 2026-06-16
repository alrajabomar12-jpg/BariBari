import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function NotFound() {
  const { pathname } = useLocation();
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#121212] p-6">
      <div className="w-full max-w-md space-y-8 text-center">
        <div className="space-y-3">
          <h1 className="text-8xl font-light tracking-tight text-neutral-700">
            404
          </h1>
          <div className="mx-auto h-px w-12 bg-neutral-800" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-medium text-white">Page not found</h2>
          <p className="text-neutral-400">
            We couldn't find{" "}
            <code className="rounded bg-neutral-800 px-1.5 py-0.5 font-mono text-sm break-all text-neutral-200">
              {pathname}
            </code>{" "}
            in this app.
          </p>
        </div>

        {import.meta.env.DEV && (
          <Alert className="text-left bg-neutral-800 border-neutral-700">
            <Hammer className="size-4 text-[#E64A19]" />
            <AlertTitle className="text-white">Still building?</AlertTitle>
            <AlertDescription className="text-neutral-400">
              This page may not exist yet — ask Bool in the chat to create it.
            </AlertDescription>
          </Alert>
        )}

        <Button variant="outline" asChild className="border-[#E64A19] text-[#E64A19] hover:bg-[#E64A19]/10">
          <Link to="/">
            <ArrowLeft className="size-4" />
            Back to home
          </Link>
        </Button>
      </div>
    </main>
  );
}
