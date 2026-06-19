import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CarbonOS | Your Sustainability Coach",
  description: "Track and reduce your personal carbon footprint with behavioral psychology and real-time interventions.",
};

import { AppLayout } from '@/components/AppLayout';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
