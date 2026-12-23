import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "AI Smart Learning Hub | Learn, Teach & Grow",
  description: "One connected learning and tuition marketplace for India. Free student registration, teacher tools and parent learning updates.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
