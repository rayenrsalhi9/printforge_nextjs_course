

export default function Time() {
    return <h1>Rendered at: {new Date().toLocaleString()}</h1>
}

// This component displays the current time.
// - During development, the timestamp refreshes on every request (SSR).
// - In production, the page is statically generated at build time, so the time is fixed unless you revalidate.
