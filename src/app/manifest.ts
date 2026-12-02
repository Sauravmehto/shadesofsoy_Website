import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** Brand colours for Android's browser bar, home-screen icon and splash screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    start_url: "/",
    display: "browser",
    theme_color: "#023A1B",
    background_color: "#FFFFF0",
    icons: [
      { src: "/icon.png", sizes: "256x256", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
