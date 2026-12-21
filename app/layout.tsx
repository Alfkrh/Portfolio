import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Portofolio | Web, UI/UX dan Video", template: "%s | Portofolio" },
  description: "Proyek pengembangan web, desain antarmuka, dan penyuntingan video.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="id" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
