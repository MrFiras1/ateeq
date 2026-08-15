import type { Metadata } from "next";
import { TrackOrderPage } from "@/components/content-pages";

export const metadata: Metadata = { title: "Track order" };
export default function Page() { return <TrackOrderPage />; }
