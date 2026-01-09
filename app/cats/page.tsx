

export default async function Page() {
    const res = await fetch('https://catfact.ninja/fact');
    const data = await res.json();
  return (
    <div>
      <h1>{data.fact}</h1>
    </div>
  );
}

// This component displays a random cat fact.
// - During development, the fact refreshes on every request (SSR).
// - In production, the page is statically generated at build time, so the fact is fixed unless you revalidate.
// - You can revalidate the page by setting the revalidate option in the fetch request.
