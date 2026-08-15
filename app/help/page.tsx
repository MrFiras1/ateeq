import type { Metadata } from "next";
import { HelpPage } from "@/components/content-pages";

export const metadata: Metadata = { title: "Help & support" };
export default function Page() { return <HelpPage />; }
