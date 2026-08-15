import type { Metadata } from "next";
import { OffersPage } from "@/components/content-pages";

export const metadata: Metadata = { title: "Offers", description: "Current Ateeq demo offers across tech and toys." };
export default function Page() { return <OffersPage />; }
