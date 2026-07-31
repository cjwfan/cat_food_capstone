function SplashPage({ error, wakeServer }) {
  return (
    <main>
      <h1>Waking up Purrfect Menu</h1>
      <p>The backend may need a moment before the feeding records load.</p>
      {error && <p>{error}</p>}
      {error && <button onClick={wakeServer}>Try Again</button>}
    </main>
  );
}

export default SplashPage;
