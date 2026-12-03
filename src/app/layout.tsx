import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MerchantShield — Demo",
  description: "Genuine sale evidence and compliance assistant demo.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
