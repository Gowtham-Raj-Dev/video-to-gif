import Link from "next/link";

/**
 * Home-page guide. Each block answers one practical question in plain words (no exact-match keyword headings) and
 * links to the tool that does the job, so the home page has its own text instead of repeating the tool pages.
 */
const BLOCKS = [
  {
    heading: "How the video to GIF converter works",
    body: "Open the MP4 to GIF tool, choose a video, then pick where the GIF starts, how many seconds it lasts, the frame rate and the width. In High quality mode ffmpeg first builds a 256-color palette from your clip and then maps every frame to it, which gives cleaner colors than a generic palette. All of this runs inside your browser tab, so the clip is never uploaded.",
    href: "/video-to-gif/",
    link: "Convert MP4 to GIF",
  },
  {
    heading: "Why GIFs get so big, and what to change first",
    body: "Every GIF frame is a full picture, so size grows with length × frame rate × width × height. Length matters most: 3 seconds instead of 10 keeps only 30% of the frames. Halving the width cuts each frame to roughly a quarter of the pixels. Dropping from 24 to 12 fps roughly halves it again. Change those before reaching for a compressor.",
    href: "/tools/",
    link: "See all GIF and video tools",
  },
  {
    heading: "Making an existing GIF smaller",
    body: "If you only have the GIF, the GIF Compressor rebuilds it with fewer frames per second and smaller dimensions: 15 fps at 90%, 12 fps at 75% or 10 fps at 60%. If the place you are posting accepts video, converting it to MP4 usually saves far more than any GIF setting.",
    href: "/gif-compressor/",
    link: "Open the GIF Compressor",
  },
  {
    heading: "Getting a phone video under a chat app's size limit",
    body: "Phone cameras record at a high bitrate, so a one-minute clip can be hundreds of megabytes. The biggest saving is resolution: bring a 1080p or 4K clip down to 720p or 480p first, then re-encode it with the Video Compressor at CRF 28 or 32. Both steps keep the sound.",
    href: "/video-compressor/",
    link: "Open the Video Compressor",
  },
  {
    heading: "GIF to MP4: smaller and smoother",
    body: "A GIF to MP4 conversion often cuts the file to a fraction of its size, because video stores motion far more efficiently than a stack of GIF frames. The result is an H.264 MP4 that plays on iPhone, Android and the web.",
    href: "/gif-to-video/",
    link: "Convert GIF to MP4",
  },
];

export function HomeGuide() {
  return (
    <section id="guide" className="container-px scroll-mt-24 py-[50px]">
      <div className="mx-auto max-w-3xl">
        <span className="section-eyebrow">Guide</span>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Convert, compress and edit GIFs and videos online
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Most online converters make you upload your file, wait, and then download a result with a logo on it. GIF
          Studio does the work on your own device instead, so it is private, has no queue and adds nothing to your
          file. Here is what people use it for most.
        </p>
        <div className="mt-8 space-y-8">
          {BLOCKS.map((b) => (
            <div key={b.heading}>
              <h3 className="font-display text-xl font-bold">{b.heading}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted">{b.body}</p>
              <Link href={b.href} className="mt-2 inline-block text-sm font-semibold text-accent hover:underline">
                {b.link} <span aria-hidden>→</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
