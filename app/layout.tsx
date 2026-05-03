import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TabSync — Save & Restore Browser Tab Groups Across Devices",
  description: "Sync browser tab sessions across devices with smart grouping and restoration based on project context. Built for web developers and digital nomads."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="66417325-b39b-4fe8-8ce8-5f325491a463"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
