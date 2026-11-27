import Link from "next/link";
import { editorialStyles as s } from "@/components/editorial";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className={`${s.textPage} page-width`}>
      <h1>A different direction.</h1>
      <p>This page could not be found. <Link href="/rooms">Explore the rooms</Link> or <Link href="/">return to the homepage</Link>.</p>
    </main>
  );
}
