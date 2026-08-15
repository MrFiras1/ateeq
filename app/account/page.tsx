import type { Metadata } from "next";
import { AccountPage } from "@/components/content-pages";

export const metadata: Metadata = { title: "Account", robots: { index: false } };
export default function Page() { return <AccountPage />; }
