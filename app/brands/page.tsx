import type { Metadata } from "next";
import { BrandsPage } from "@/components/content-pages";

export const metadata: Metadata = { title: "Brands" };
export default function Page() { return <BrandsPage />; }
