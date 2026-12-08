import { TOOLS, type IconName } from "./tools";

export interface WhyItem {
  icon:
    | "bolt"
    | "shield"
    | "infinity"
    | "tag"
    | "cpu"
    | "phone"
    | "cloudoff"
    | "keyoff"
    | "sparkle"
    | "heart";
  title: string;
  description: string;
}

// Every line below describes what the site really does (see lib/toolProcessing.ts and lib/ffmpeg.ts). No speed or
// scale claims that the single-threaded ffmpeg.wasm build cannot back up.
export const TRUST_BADGES = [
  "Runs in your browser",
  "Files stay on your device",
  "Built on ffmpeg",
  "No account needed",
  "No watermark",
  "Phone and desktop",
];

export const WHY_CHOOSE: WhyItem[] = [
  { icon: "cloudoff", title: "Nothing is uploaded", description: "ffmpeg is compiled to WebAssembly and runs inside the browser tab, so your video or GIF is never sent to a server." },
  { icon: "tag", title: "No watermark", description: "The file you download is exactly what ffmpeg produced. No logo, no end card." },
  { icon: "keyoff", title: "No account", description: "Open a tool and pick a file. There is no sign-up, email or login anywhere on the site." },
  { icon: "bolt", title: "Real settings", description: "Start time, length, frame rate, width, palette mode, CRF level: the same options ffmpeg uses, with sensible defaults." },
  { icon: "infinity", title: "No daily cap", description: "There is no count or quota. The practical limit is your device's memory, so very large files may fail." },
  { icon: "cpu", title: "Honest about speed", description: "Work happens on your own CPU in a single thread. Short clips finish quickly; long or 4K videos take minutes." },
  { icon: "phone", title: "Works on phones", description: "Every tool runs in current mobile browsers. On older phones, keep clips short for the best results." },
  { icon: "shield", title: "Private by design", description: "No upload means no copy of your file on anyone's server, and nothing to delete afterwards." },
  { icon: "sparkle", title: "Free", description: "All eight tools are free to use, with no trial, paywall or premium tier." },
  { icon: "heart", title: "Made by one developer", description: "Built and maintained by Gowtham at CodeLove. Ideas and bug reports go straight to him." },
];

export interface ShowcaseItem {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  accentFrom: string;
  accentTo: string;
  icon: IconName;
}

export const SHOWCASE: ShowcaseItem[] = [
  {
    eyebrow: "For Creators",
    title: "Reaction GIFs from your own clips",
    description:
      "Pick the second where the moment starts, give it 2 to 5 seconds, and export at 12–15 fps and about 480 px wide. The High quality mode builds a palette from the clip itself, so skin tones and gradients band less than with a fixed 256-color palette.",
    points: ["Start time and length in seconds", "High, Standard or Small (64-color) mode", "Loop forever or play once"],
    accentFrom: "from-cyan-400",
    accentTo: "to-blue-500",
    icon: "videoToGif",
  },
  {
    eyebrow: "For Developers",
    title: "Lighter demos for READMEs and docs",
    description:
      "A screen-recording GIF in a README can weigh tens of megabytes. Resize it to the column width, compress it to 10–12 fps, or turn it into an H.264 MP4 with fast-start, which is usually a fraction of the size and can autoplay muted in a <video> tag.",
    points: ["GIF to MP4 with yuv420p and faststart", "Lanczos resizing that keeps text readable", "One file at a time, processed locally"],
    accentFrom: "from-fuchsia-400",
    accentTo: "to-cyan-400",
    icon: "gifCompress",
  },
  {
    eyebrow: "For Social",
    title: "Vertical and square crops for posting",
    description:
      "Drag a crop box over a frame of the video and snap it to 9:16 for Reels, Shorts and TikTok, 1:1 or 4:5 for feed posts. Then bring it down to 720p or compress it at CRF 28 or 32 so it fits a chat app's size limit.",
    points: ["9:16, 1:1, 4:5, 16:9 or free crop", "1080p, 720p, 480p or 360p resize", "Sound kept when cropping and resizing"],
    accentFrom: "from-emerald-400",
    accentTo: "to-cyan-400",
    icon: "videoCrop",
  },
];

export const HOW_IT_WORKS = [
  { step: "01", icon: "grid", title: "Choose a tool", description: "Open the tool for the job: convert, resize, crop or compress." },
  { step: "02", icon: "upload", title: "Pick your file", description: "Choose a video or GIF. Your browser reads it locally; nothing is uploaded." },
  { step: "03", icon: "sliders", title: "Adjust settings", description: "Set the frame rate, width, crop box or quality level, or keep the defaults." },
  { step: "04", icon: "download", title: "Download the result", description: "Check the preview and the new file size, then save it. No watermark is added." },
] as const;

export const FORMATS = {
  video: ["MP4", "MOV", "WEBM", "MKV", "AVI"],
  gif: ["Animated GIF in", "Animated GIF out", "MP4 (H.264) out"],
};

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
}

// Only facts that are true by construction: counted from the tool list or fixed by how the site works.
export const STATS: Stat[] = [
  { value: TOOLS.length, suffix: "", label: "Free tools" },
  { value: 0, suffix: "", label: "Files uploaded to a server" },
  { value: 0, suffix: "", label: "Watermarks" },
  { value: 0, suffix: "", label: "Sign-ups needed" },
];

export interface Faq {
  question: string;
  answer: string;
}

export const HOME_FAQS: Faq[] = [
  { question: "Is GIF Studio free, and does it add a watermark?", answer: "All eight tools are free, with no account and no watermark. There is no paid tier or trial." },
  { question: "Is my file uploaded to a server?", answer: "No. The tools run ffmpeg compiled to WebAssembly inside your browser tab, so the file is read and processed on your device. Nothing is stored anywhere, and it is gone when you close the tab." },
  { question: "Why does the first conversion take longer?", answer: "The first time you press Convert, the browser downloads the ffmpeg converter (about 30 MB). It is cached, so later conversions start straight away." },
  { question: "How big a file can I use?", answer: "There is no quota or count, but the converter runs in a single thread inside the browser's memory. Short clips and GIFs are quick; long or 4K videos take minutes and very large files can run out of memory, especially on phones. Trim or resize first if that happens." },
  { question: "Which video formats can I convert?", answer: "MP4, MOV and WEBM work best. Most MKV and AVI files work too, as long as your browser lets you pick them and ffmpeg can decode the codec inside." },
  { question: "What settings does the MP4 to GIF converter have?", answer: "Start time and duration in seconds, frame rate from 5 to 30 fps (15 by default), width up to 1920 px (480 by default), a quality mode (High builds a palette from the clip, Standard is faster, Small uses 64 colors) and loop forever or play once." },
  { question: "How does the GIF compressor make a GIF smaller?", answer: "It lowers the frame rate and scales the frames down: Light is 15 fps at 90% size, Balanced 12 fps at 75%, Strong 10 fps at 60%. The new file size is shown before you download." },
  { question: "What does the video compressor change?", answer: "It re-encodes the video as H.264 with AAC audio at CRF 23 (High quality), 28 (Balanced) or 32 (Small size), keeping the resolution. For a much smaller file, lower the resolution first with Video Resize." },
  { question: "Do the video tools keep the sound?", answer: "Yes. Video Crop, Video Resize and Video Compressor keep the audio track. GIFs have no sound, so GIF to MP4 makes a silent video." },
  { question: "Does it work on phones?", answer: "Yes, in current mobile browsers on Android and iPhone. Phones have less memory than computers, so keep clips short for the most reliable results." },
];

