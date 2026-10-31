import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nisrent — Make space work harder",
  description:
    "Discover flexible commercial spaces, share unused space, and grow your business with Nisrent.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
