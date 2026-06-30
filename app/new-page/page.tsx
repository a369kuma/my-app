"use client";

import { FormEvent, useState } from "react";

export default function NewPage() {
  const [prompt, setPrompt] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [generatedResponse, setGeneratedResponse] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Do not call the API with an empty prompt.
    if (prompt.trim().length === 0) {
      setStatusMessage("Please enter a prompt before submitting.");
      return;
    }

    setIsSubmitting(true);
    setStatusMessage("Submitting prompt...");
    setGeneratedResponse("");

    try {
      // Send the typed input value to the prompt API endpoint.
      const response = await fetch("/api/prompt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const result = await response.json();

      if (!response.ok) {
        setStatusMessage(result.error ?? "Something went wrong.");
        return;
      }

      setStatusMessage(result.message ?? "Prompt submitted.");
      setGeneratedResponse(result.response ?? "");
      setPrompt("");
    } catch {
      setStatusMessage("Unable to submit prompt.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 font-sans text-zinc-950 dark:bg-black dark:text-zinc-50">
      <section className="w-full max-w-sm">
        {/* Page title shown above the form. */}
        <h1 className="mb-6 text-3xl font-semibold">new page</h1>

        {/* Basic input form with a text field and submit button. */}
        <form className="flex gap-3" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="new-page-input">
            Input
          </label>
          <input
            id="new-page-input"
            name="input"
            type="text"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Enter text"
            className="min-w-0 flex-1 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 outline-none transition focus:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-50"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-300"
          >
            {isSubmitting ? "Submitting" : "Submit"}
          </button>
        </form>
        {statusMessage ? (
          <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
            {statusMessage}
          </p>
        ) : null}
        {generatedResponse ? (
          <div className="mt-5 rounded-md border border-zinc-200 bg-white p-4 text-sm leading-6 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
            {/* Show the LLM response returned by the API. */}
            {generatedResponse}
          </div>
        ) : null}
      </section>
    </main>
  );
}
