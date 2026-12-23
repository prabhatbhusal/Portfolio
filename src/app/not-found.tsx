import Link from "@/components/StaticLink";
export default function NotFound() {
  return (
    <main className="rail head missing">
      <div className="meta">Error 404</div>
      <h1>Page not found.</h1>
      <p>
        This address may have changed. You can still explore my work or return
        home.
      </p>
      <div className="actions">
        <Link href="/" className="btn primary">
          Return home
        </Link>
        <Link className="accent" href="/work">
          Explore work →
        </Link>
      </div>
    </main>
  );
}
