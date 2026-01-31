import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tanya Gupta | Product Manager",
  description: "Voice-prompted portfolio website showcasing product management work, skills, and philosophy. Explore using voice or text input.",
  keywords: ["product manager", "portfolio", "voice interface", "UX", "product design"],
  authors: [{ name: "Tanya Gupta" }],
  openGraph: {
    title: "Tanya Gupta | Product Manager",
    description: "Voice-prompted portfolio website showcasing product management work.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
