import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js App Router + Xansql",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ maxWidth: 820, margin: "40px auto", fontFamily: "sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
