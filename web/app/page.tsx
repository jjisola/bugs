export default function Page() {
  return (
    <main
      style={{
        height: "100vh",
        display: "grid",
        placeItems: "center",
        fontFamily: "system-ui, Segoe UI, Roboto, Arial",
        letterSpacing: "0.1em"
      }}
    >
      <h1 style={{ fontSize: "clamp(3rem, 12vw, 10rem)", margin: 0 }}>BUGS</h1>
    </main>
  );
}