import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Freya Jayant Vora & Rachit Khanna · Royal Wedding Invitation (Feb 9–11, 2027)",
  description:
    "A personalized digital wedding invitation celebrating the union of Freya Jayant Vora & Rachit Khanna in Kapurthala, Punjab.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-royal-parchment text-ink selection:bg-crimson selection:text-ivory">
        {children}
      </body>
    </html>
  );
}
