import { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ramyaa Electro Gear Pvt. Ltd.",
    short_name: "Ramyaa Electro",
    description: "Leading manufacturer of industrial electrical equipment - Transformers, Servo Stabilizers, Control Panels, UPS Systems",
    start_url: "/",
    display: "standalone",
    background_color: "#002B6B",
    theme_color: "#002B6B",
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
  }
}
