import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Siri Colour Lab: Photo Studio & Colour Lab, Basavanagudi",
    short_name: "Siri Colour Lab",
    description: "Photo studio, album design & printing and professional colour lab in Basavanagudi, Bangalore.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4eddf",
    theme_color: "#092c63",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
