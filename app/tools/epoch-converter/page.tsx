import type { Metadata } from "next"
import { EpochConverter } from "./epoch-converter"
import "./epoch.css"

export const metadata: Metadata = {
  title: "Epoch & Unix timestamp converter",
  description:
    "Convert Unix timestamps to readable dates and back. Seconds, milliseconds, microseconds and nanoseconds are detected automatically. Time zones, durations and batch conversion.",
  alternates: { canonical: "/tools/epoch-converter/" },
  openGraph: {
    title: "Epoch & Unix timestamp converter",
    url: "/tools/epoch-converter/",
  },
}

export default function EpochConverterPage() {
  return <EpochConverter />
}
