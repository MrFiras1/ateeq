import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="shell not-found-page"><span><SearchX size={36} /></span><p className="eyebrow">404 · Lost aisle</p><h1>We couldn’t find that page.</h1><p>The product may have moved, or the link might be taking a day off.</p><Link href="/" className="button button-primary"><ArrowLeft size={17} /> Return home</Link></main>
  );
}
