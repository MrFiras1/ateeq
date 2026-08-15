import type { Metadata } from "next";
import { ComparePage } from "@/components/shopping-pages";

export const metadata: Metadata = { title: "Compare products" };
export default function Page() { return <ComparePage />; }
