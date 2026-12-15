import "./globals.css";
import Link from "next/link";
export const metadata = { title: "RITEDITS", description: "Digital editing tools and sound effects." };
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><header className="nav"><Link className="brand" href="/">RITEDITS</Link><nav><Link href="/packs">Packs</Link><Link href="/contact">Contact</Link><Link href="/cart">Cart</Link><Link href="/account">Sign in</Link></nav></header>{children}<footer>© {new Date().getFullYear()} RITEDITS</footer></body></html>;
}