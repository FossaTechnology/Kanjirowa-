import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kanjirowa Studio",
  description: "Content Management System for Kanjirowa School",
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}
