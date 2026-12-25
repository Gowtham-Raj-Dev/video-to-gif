import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { ToolCard } from "@/components/ToolCard";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/Icons";
import { TOOLS } from "@/lib/tools";

// GIF searches only: the video-only tools are indexed on videotoimages.codelove.in, not here (see Tool.noindex).
const TASKS = [
  { label: "Convert MP4 to GIF", href: "/video-to-gif/" },
  { label: "Convert an iPhone MOV video to GIF", href: "/mov-to-gif/" },
  { label: "Turn a screen recording into a GIF", href: "/screen-recording-to-gif/" },
  { label: "Convert WEBM to GIF", href: "/webm-to-gif/" },
  { label: "Convert GIF to MP4", href: "/gif-to-video/" },
  { label: "Post a GIF on Instagram or WhatsApp", href: "/gif-to-mp4-for-instagram/" },
  { label: "Make a GIF smaller in MB", href: "/gif-compressor/" },
  { label: "Resize a GIF", href: "/gif-resize/" },
  { label: "Crop a GIF to a square", href: "/gif-crop/" },
];

export function ToolsSection() {
  return (
    <section id="tools" className="container-px scroll-mt-24 py-[50px]">
      <SectionHeading
        eyebrow="The Toolkit"
        title="A tool for every GIF & video task"
        description="Eight browser-based tools to convert, resize, crop and compress. Each page explains its settings and when to use it."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TOOLS.map((tool, i) => (
          <ToolCard key={tool.slug} tool={tool} index={i} />
        ))}
      </div>

      {/* What people search for, each linked straight to the tool that does it */}
      <div className="mx-auto mt-12 max-w-3xl rounded-xl border border-[color:var(--border)] bg-[color:var(--card)] p-6 sm:p-8">
        <h3 className="font-display text-xl font-bold">Popular GIF searches</h3>
        <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
          {TASKS.map((t) => (
            <li key={t.href + t.label}>
              <Link href={t.href} className="text-muted transition hover:text-accent">
                {t.label} <span aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <Reveal className="mt-12 text-center">
        <Link href="/tools/" className="btn-ghost">
          View all tools <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </Reveal>
    </section>
  );
}
