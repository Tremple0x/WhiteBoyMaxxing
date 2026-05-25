import "./globals.css";

export const metadata = {
  title: "$WBM // WHITEBOYMAXXING — 2AM GAS STATION DIMENSION",
  description:
    "An underground memecoin movement born in the parking lot at 2 AM. Monster cans, flaming carts, broken CRTs, and pure suburban burnout energy.",
  openGraph: {
    title: "$WBM // WHITEBOYMAXXING",
    description: "The 2AM gas station memecoin. No rules. No mercy. No mids.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="grain">
        {/* Persistent CRT scanline overlay */}
        <div className="scanlines" aria-hidden="true" />
        {/* CRT vignette / monitor curve */}
        <div className="crt-vignette" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
