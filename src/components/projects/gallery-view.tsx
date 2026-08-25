"use client";

import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";
import Image from "next/image";
import {
  Children,
  createContext,
  isValidElement,
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { CaptureFrame } from "@/components/projects/capture-frame";
import { BlueprintLoader } from "@/components/ui/blueprint-loader";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { FrameMarks } from "@/components/ui/frame-marks";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

type GalleryItem = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type GalleryContextValue = {
  items: GalleryItem[];
  open: (src: string) => void;
};

const GalleryContext = createContext<GalleryContextValue | null>(null);

function readCaptures(children: ReactNode): GalleryItem[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement(child)) {
      return [];
    }

    const props = child.props as {
      src?: unknown;
      alt?: unknown;
      width?: unknown;
      height?: unknown;
    };

    if (typeof props.src !== "string") {
      return [];
    }

    return [
      {
        src: props.src,
        alt: typeof props.alt === "string" ? props.alt : "",
        width: typeof props.width === "number" ? props.width : undefined,
        height: typeof props.height === "number" ? props.height : undefined,
      },
    ];
  });
}

export function Capture({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}) {
  const gallery = useContext(GalleryContext);
  const landscape = width != null && height != null && width > height;

  return (
    <div className="relative">
      <CaptureFrame
        src={src}
        alt={alt}
        fit="contain"
        width={width}
        height={height}
        sizes={
          landscape
            ? "(min-width: 768px) 48rem, 90vw"
            : "(min-width: 768px) 24rem, 90vw"
        }
        className="w-full"
      />
      {gallery ? (
        <button
          type="button"
          className="absolute inset-0 z-20 cursor-zoom-in rounded-[2px] focus-visible:ring-3 focus-visible:ring-signal/50 focus-visible:outline-none"
          onClick={() => gallery.open(src)}
          aria-label={`${site.a11y.openCapture}. ${alt}`}
        />
      ) : null}
    </div>
  );
}

export function GalleryView({
  wide = false,
  children,
}: {
  wide?: boolean;
  children: ReactNode;
}) {
  const items = useMemo(() => readCaptures(children), [children]);
  const [index, setIndex] = useState<number | null>(null);

  const open = useCallback(
    (src: string) => {
      const next = items.findIndex((item) => item.src === src);
      if (next >= 0) {
        setIndex(next);
      }
    },
    [items],
  );

  const context = useMemo(() => ({ items, open }), [items, open]);

  return (
    <GalleryContext.Provider value={context}>
      <div
        className={cn("mt-4 grid gap-4", wide ? undefined : "sm:grid-cols-2")}
      >
        {children}
      </div>
      <CapturePreview items={items} index={index} onIndexChange={setIndex} />
    </GalleryContext.Provider>
  );
}

function CapturePreview({
  items,
  index,
  onIndexChange,
}: {
  items: GalleryItem[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
}) {
  const item = index === null ? null : items[index];
  const count = items.length;
  const canStep = count > 1;
  const canPrev = index !== null && index > 0;
  const canNext = index !== null && index < count - 1;

  const step = useCallback(
    (delta: number) => {
      if (index === null) {
        return;
      }
      const next = index + delta;
      if (next < 0 || next >= count) {
        return;
      }
      onIndexChange(next);
    },
    [count, index, onIndexChange],
  );

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!canStep) {
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  }

  return (
    <Dialog
      open={item !== null}
      onOpenChange={(open) => {
        if (!open) {
          onIndexChange(null);
        }
      }}
    >
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-bg/85 supports-backdrop-filter:backdrop-blur-sm"
        className="border-line bg-bg-elevated max-h-[92vh] w-[min(96vw,80rem)] max-w-none gap-0 overflow-hidden rounded-[2px]! p-0 sm:max-w-none"
        onKeyDown={onKeyDown}
      >
        <FrameMarks />
        <DialogTitle className="sr-only">
          {site.a11y.capturePreview}
        </DialogTitle>
        <DialogDescription className="sr-only">
          {item?.alt ?? site.a11y.capturePreview}
        </DialogDescription>
        <div className="border-line flex items-center justify-between border-b px-4 py-3">
          <p className="font-mono text-[11px] tracking-[0.16em] text-text-faint uppercase">
            {index === null
              ? null
              : `${String(index + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`}
          </p>
          <DialogClose
            className="text-text-muted hover:text-foreground focus-visible:ring-signal/50 rounded-[2px] p-1 focus-visible:ring-3 focus-visible:outline-none"
            aria-label={site.a11y.closeCapture}
          >
            <XIcon className="size-4" />
          </DialogClose>
        </div>
        <div className="relative flex items-center justify-center px-12 py-5 sm:px-16">
          {item ? <PreviewCapture key={item.src} item={item} /> : null}
          {canStep ? (
            <>
              <button
                type="button"
                disabled={!canPrev}
                className="border-line bg-bg/80 text-foreground hover:border-signal/45 focus-visible:ring-signal/50 absolute top-1/2 left-3 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-[2px] border focus-visible:ring-3 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-30"
                onClick={() => step(-1)}
                aria-label={site.a11y.previousCapture}
              >
                <ChevronLeftIcon className="size-4" />
              </button>
              <button
                type="button"
                disabled={!canNext}
                className="border-line bg-bg/80 text-foreground hover:border-signal/45 focus-visible:ring-signal/50 absolute top-1/2 right-3 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-[2px] border focus-visible:ring-3 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-30"
                onClick={() => step(1)}
                aria-label={site.a11y.nextCapture}
              >
                <ChevronRightIcon className="size-4" />
              </button>
            </>
          ) : null}
        </div>
        {item?.alt ? (
          <p className="border-line text-text-muted border-t px-4 py-3 text-sm leading-relaxed">
            {item.alt}
          </p>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function PreviewCapture({ item }: { item: GalleryItem }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative flex min-h-[min(42vh,22rem)] w-full items-center justify-center">
      {loaded ? null : (
        <BlueprintLoader
          compact
          label={site.a11y.loadingCapture}
          className="pointer-events-none absolute inset-0 z-1"
        />
      )}
      <Image
        src={item.src}
        alt={item.alt}
        width={item.width ?? 473}
        height={item.height ?? 1024}
        sizes="90vw"
        priority
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={cn(
          "h-auto max-h-[min(72vh,52rem)] w-auto max-w-full object-contain transition-opacity duration-base ease-out-premium motion-reduce:transition-none",
          loaded ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}
