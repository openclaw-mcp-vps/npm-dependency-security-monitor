import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "npm Security Monitor — Track CVEs in Your Dependencies",
  description: "Monitor npm package.json files for security vulnerabilities. Get alerted when new CVEs are discovered with automated fix suggestions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f86f86b1-3ab6-4d15-8d68-becfae95bc23"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
