import type { Metadata } from "next";
import { AboutPage } from "@/components/content-pages";

export const metadata: Metadata = { title: "About Ateeq" };
export default function Page() { return <AboutPage />; }
