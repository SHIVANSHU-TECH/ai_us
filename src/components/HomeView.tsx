"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { resumeKnowledge } from "@/lib/resume-knowledge";
import { ProfilePanel } from "@/components/ProfilePanel";
import { ChatInterface } from "@/components/ChatInterface";

export function HomeView() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [externalPrompt, setExternalPrompt] = useState<string | null>(null);

  useEffect(() => {
    const ask = searchParams.get("ask");
    if (ask) {
      setExternalPrompt(ask);
      router.replace("/", { scroll: false });
    }
  }, [searchParams, router]);

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <ProfilePanel />
      <ChatInterface
        mode="resume"
        externalPrompt={externalPrompt}
        onExternalPromptConsumed={() => setExternalPrompt(null)}
      />
      <aside className="panel flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold text-soft">Want an AI portfolio like this?</h2>
          <p className="mt-1 text-sm text-mute">Get a personal site that answers recruiter questions using your approved experience and projects.</p>
        </div>
        <a className="shrink-0 border border-mint px-4 py-3 font-mono text-sm text-mint hover:underline"
          href={`mailto:${resumeKnowledge.profile.email}?subject=AI%20portfolio%20enquiry&body=${encodeURIComponent("Hi Shivanshu, I’d like a quote for an AI portfolio.\nTarget role: \nPreferred launch date: ")}`}>
          Request a quote
        </a>
      </aside>
    </div>
  );
}
