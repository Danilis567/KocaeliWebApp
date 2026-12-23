import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
 title: 'Kocaelikart — Şehrin her gününde, yanında',
 description: 'Ulaşım, KOBİS ve şehir yaşamını buluşturan Kocaelikart dijital cüzdan deneyimi.',
 robots: { index: false, follow: false },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="tr"><body>{children}</body></html>;
}
