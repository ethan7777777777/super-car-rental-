import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <Link href="/" className="brand">NOIR EXOTICS</Link>
          <Link href="/admin" className="adminLink">Admin</Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
