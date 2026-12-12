"use client"

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#000", color: "#fff", fontFamily: "ui-monospace, monospace" }}>
        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            textAlign: "center",
          }}
        >
          <p style={{ color: "#FFC700", textTransform: "uppercase", letterSpacing: "0.2em", fontSize: "0.75rem" }}>
            Atai SDK
          </p>
          <h1 style={{ fontSize: "2.5rem", margin: "1.5rem 0 0" }}>The app could not load.</h1>
          <p style={{ color: "#b3b3b3", maxWidth: "32rem", lineHeight: 1.6 }}>
            Reload the page or try again. If it keeps happening, email security@atai.ink.
          </p>
          <button
            onClick={reset}
            style={{
              marginTop: "2rem",
              border: "1px solid #FFC700",
              background: "transparent",
              color: "#FFC700",
              padding: "0.75rem 1.25rem",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  )
}
