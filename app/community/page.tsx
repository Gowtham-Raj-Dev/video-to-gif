import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import CommunityBoard from "@/components/CommunityBoard";
import { buildMetadata } from "@/lib/seo";

// The board's messages load in the browser from Firestore, so crawlers see an empty board ("0 messages"). An empty
// page in the index is thin content that drags the whole site down, so it stays noindex (links still followed) and
// out of the sitemap until it has real, server-rendered messages.
export const metadata: Metadata = {
  ...buildMetadata({
    title: "Community Messages — GIF Tool Ideas & Feedback",
    description:
      "Share feedback, GIF conversion presets, quality suggestions, or bug reports for GIF Studio (videotogif.codelove.in).",
    path: "/community",
  }),
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function CommunityPage() {
  return (
    <section className="container-px pt-[114px] pb-[50px]">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Community", path: "/community" },
        ]}
      />
      <CommunityBoard
        site="videotogif.codelove.in"
        siteName="Video to GIF"
        subtitle="Suggest new GIF conversion presets, compression targets, or report video-to-GIF issues. Replies from Gowtham appear right here."
        topics={["MP4 to GIF", "GIF Compressor", "GIF to MP4", "Crop & Resize", "FPS / Quality"]}
        placeholder="What GIF tool or preset would make your workflow easier?"
        theme="auto"
        accent="#ec4899"
        accentInk="#ffffff"
      />
    </section>
  );
}
