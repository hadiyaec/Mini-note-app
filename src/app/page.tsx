import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 20 }}>
      <h1>📝 Mini Note App</h1>
      <p>Welcome! Create and manage your notes easily.</p>
      <Link href="/notes">Go to Notes</Link>
    </main>
  );
}
