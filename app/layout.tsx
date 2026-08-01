import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://knopfauge4.github.io"),
  title: "Palatinate Weddings | Hochzeitsplanung in der Pfalz",
  description: "Individuelle Hochzeitsplanung in der Pfalz, Mainz und Umgebung.",
  icons: { icon: "/media/palatinate-logo.png" },
  openGraph: {
    title: "Palatinate Weddings",
    description: "Hochzeitsplanung in der Pfalz",
    images: ["/og.png"],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="de"><body>{children}</body></html>;
}
