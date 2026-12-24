import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NextSem SSC — CBT Mocks, Quants & PYQs",
    short_name: "NextSem SSC",
    description:
      "Free SSC CGL, CHSL, MTS, GD & CPO CBT Mock Tests, Quants Lessons, and Shift-Wise PYQs.",
    start_url: "/cbt",
    display: "standalone",
    background_color: "#0b1224",
    theme_color: "#f59e0b",
    orientation: "portrait",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
