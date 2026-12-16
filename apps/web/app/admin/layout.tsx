import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | NS Tours and Travels",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
