import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'AI Smart Learning Hub', description: 'One connected learning and tuition marketplace for India.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
