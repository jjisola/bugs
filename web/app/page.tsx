// export default function Page() {
//   return (
//     // <main
//     //   style={{
//     //     height: "100vh",
//     //     display: "grid",
//     //     placeItems: "center",
//     //     fontFamily: "system-ui, Segoe UI, Roboto, Arial",
//     //     letterSpacing: "0.1em"
//     //   }}
//     // >
//     <main className="grid min-h-screen place-items-center font-sans">
//       <h1 style={{ fontSize: "clamp(3rem, 12vw, 10rem)", margin: 0 }}>BUGS</h1>
//     </main>
//   );
// }

export default function Page() {
  return (
    <main className="grid min-h-screen place-items-center bg-gray-900">
      <h1 className="text-[clamp(3rem,12vw,10rem)] text-blue-400">BUGS</h1>
    </main>
  );
}