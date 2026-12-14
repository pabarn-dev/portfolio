import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

export type Media =
  | { type: "video"; src: string; poster?: string; alt: string }
  | { type: "image"; src: string; alt: string };

type Props = {
  title: string;
  media: Media[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const ProjectGallery = ({ title, media, open, onOpenChange }: Props) => {
  const [index, setIndex] = useState(0);
  const count = media.length;
  const current = media[index];

  useEffect(() => {
    if (open) setIndex(0);
  }, [open]);

  const go = useCallback(
    (delta: number) => setIndex((i) => (i + delta + count) % count),
    [count],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  if (!current) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        onKeyDown={onKeyDown}
        className="max-h-[95vh] w-[95vw] max-w-5xl gap-3 overflow-y-auto p-3 sm:p-5"
      >
        <div className="pr-8">
          <DialogTitle className="text-lg sm:text-xl">{title}</DialogTitle>
          <DialogDescription className="text-sm">
            {current.type === "video" ? "Vidéo de démonstration" : current.alt} · {index + 1} / {count}
          </DialogDescription>
        </div>

        <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-lg bg-black">
          {current.type === "video" ? (
            <video
              key={current.src}
              src={current.src}
              poster={current.poster}
              className="h-full w-full object-contain"
              controls
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          ) : (
            <img
              key={current.src}
              src={current.src}
              alt={current.alt}
              className="h-full w-full object-contain"
            />
          )}

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Média précédent"
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Média suivant"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {count > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {media.map((m, i) => (
              <button
                key={m.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={m.type === "video" ? "Vidéo de démonstration" : m.alt}
                aria-current={i === index}
                className={`relative h-16 w-24 flex-none overflow-hidden rounded-md border-2 transition sm:h-20 sm:w-32 ${
                  i === index ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={m.type === "video" ? m.poster ?? "" : m.src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full bg-muted object-cover object-top"
                />
                {m.type === "video" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                    <Play className="h-6 w-6 fill-white text-white" />
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ProjectGallery;
