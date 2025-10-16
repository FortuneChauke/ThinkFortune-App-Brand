import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ThinkFortune Brand Guide",
  description: "Design system and brand assets",
};

export default function BrandLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
