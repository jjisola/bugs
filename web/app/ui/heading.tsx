export default function Heading({ children }: { children: React.ReactNode }) {
  return <h1 style={{ fontSize: "2rem", margin: 0 }}>{children}</h1>;
}