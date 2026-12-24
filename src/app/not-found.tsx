import { ButtonLink } from "@/components/ui/Button";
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
        <ButtonLink href="/" variant="primary">
          Return home
        </ButtonLink>
        <ButtonLink variant="text" className="accent" href="/work">
          Explore work →
        </ButtonLink>
      </div>
    </main>
  );
}
