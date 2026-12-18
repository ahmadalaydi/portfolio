import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section">
      <div className="container section-head left">
        <p className="eyebrow">404</p>
        <h1>This page is not on the map</h1>
        <p className="lede">The route you requested is not part of this portfolio.</p>
        <Link className="btn btn-primary" href="/">Back home</Link>
      </div>
    </main>
  );
}
