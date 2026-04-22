import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dermatix Clinic Woodbridge | Medical Aesthetics",
  description:
    "A Woodbridge medical aesthetics clinic for injectables, skin renewal, HIFU, laser hair removal, PRP, Hydrafacial, peels, and personalized consultations."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
