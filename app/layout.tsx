import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cron Test POC",
  description: "Minimal Next.js Cron POC",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif", margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}
