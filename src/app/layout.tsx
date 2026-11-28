import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CipherQuest | Cybersecurity for curious minds",
  description: "A friendly capture-the-flag learning space for K-12 students.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
