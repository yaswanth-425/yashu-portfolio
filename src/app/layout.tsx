import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./global.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Naga Yaswanth Manepalli — Full Stack Developer",
  description:
    "Portfolio of Naga Yaswanth Manepalli — Full Stack Developer based in Hyderabad. React.js, Java, Flutter, REST APIs.",
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="/fontawesome/releases/v6.3.0/css/pro.min.css?token=2c15cc0cc7"
        />
      </head>

      <body
        className="portfolio-body"
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}