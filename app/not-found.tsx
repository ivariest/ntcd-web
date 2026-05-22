import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-body">
      <section className="section">
        <div className="container">
          <div className="panel">
            <span className="eyebrow">404</span>
            <h1 style={{ margin: "18px 0 12px", fontSize: "clamp(2.4rem, 5vw, 4rem)", lineHeight: 1 }}>
              Page not found
            </h1>
            <p className="muted" style={{ maxWidth: 640 }}>
              The page you are looking for does not exist yet or has been moved.
            </p>
            <div className="button-row">
              <Link className="button" href="/">
                Back to home
              </Link>
              <Link className="button-secondary" href="/contact">
                Contact NTCD
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

