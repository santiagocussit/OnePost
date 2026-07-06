"use client";

import { useEffect, useMemo, useState } from "react";
import { Avatar } from "@/components/common/Avatar";
import { Button } from "@/components/common/Button";
import { CountdownTimer } from "@/components/common/CountdownTimer";
import type { ViewerState } from "@/types/database.types";

interface PostComposerProps {
  onPublish: (content: string) => void;
  viewer: ViewerState;
}

const maxLength = 280;

export function PostComposer({ onPublish, viewer }: PostComposerProps) {
  const [content, setContent] = useState("");
  const [now, setNow] = useState(() => Date.now());
  const nextPostTime = useMemo(() => new Date(viewer.nextPostAt).getTime(), [viewer.nextPostAt]);
  const canPost = nextPostTime <= now;
  const remaining = maxLength - content.length;
  const isTooLong = remaining < 0;
  const canSubmit = canPost && content.trim().length > 0 && !isTooLong;

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 1000);

    return () => window.clearInterval(interval);
  }, []);

  function submitPost() {
    if (!canSubmit) {
      return;
    }

    onPublish(content.trim());
    setContent("");
  }

  return (
    <section className="rounded-md border border-neutral-800 bg-neutral-900 p-4">
      <div className="flex items-start gap-3">
        <Avatar profile={viewer.profile} />
        <div>
          <h2 className="text-xl font-semibold text-neutral-50">Tu post diario</h2>
          <p className="mt-1 text-sm text-neutral-400">
            {canPost ? (
              "Tenes una publicacion disponible."
            ) : (
              <>
                Proximo intento en <CountdownTimer target={viewer.nextPostAt} />.
              </>
            )}
          </p>
        </div>
      </div>

      <textarea
        className="mt-4 min-h-40 w-full resize-none rounded-md border border-neutral-700 bg-neutral-950 p-3 text-base leading-7 text-neutral-50 outline-none transition placeholder:text-neutral-600 focus:border-neutral-400"
        maxLength={maxLength + 40}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Escribi el unico mensaje que vale publicar hoy."
        value={content}
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className={`text-sm ${isTooLong ? "text-red-400" : "text-neutral-400"}`}>
          {remaining} caracteres disponibles
        </p>
        <Button
          disabled={!canSubmit}
          onClick={submitPost}
          title={!canPost ? "Ya publicaste dentro de las ultimas 24 horas." : undefined}
          type="button"
        >
          Publicar
        </Button>
      </div>
    </section>
  );
}
