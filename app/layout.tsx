import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bookish — Meeting Scheduling Software",
  description:
    "Easy, powerful scheduling. Book meetings, manage your calendar, and eliminate back-and-forth emails.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
