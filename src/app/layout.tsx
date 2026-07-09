import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-it",
});

export const metadata: Metadata = {
  title: "CRIANTO — Visual Intelligence for Launches",
  description: "Estúdio de inteligência visual para lançamentos imobiliários premium.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={interTight.variable}>
      <body>{children}</body>
    </html>
  );
}
