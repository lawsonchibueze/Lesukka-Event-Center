import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lesukaa — Lounge & Event Center",
  description: "Lounge, club, restaurant and event center under one roof.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en"><body>{children}</body></html>
  );
}
