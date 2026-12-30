import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (<div>
    <Link href="/about">about</Link>
    <br />
    <Link href="/products">products</Link>
  </div>)
}
