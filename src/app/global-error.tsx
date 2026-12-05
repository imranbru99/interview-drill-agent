"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Segoe UI, sans-serif", background: "#050805", color: "#b6f5c8", padding: "2rem" }}>
        <main id="main">
          <p style={{ color: "#3ddc84", letterSpacing: "0.14em", textTransform: "uppercase" }}>Drill Card</p>
          <h1>The desk hit a problem</h1>
          <p>Try again. A saved card and a filed line are not changed by this screen.</p>
          {error.digest ? <p>Reference {error.digest}</p> : null}
          <button
            type="button"
            onClick={() => reset()}
            style={{ background: "#3ddc84", color: "#041208", border: 0, borderRadius: 999, padding: "0.5rem 0.9rem", fontWeight: 700 }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
