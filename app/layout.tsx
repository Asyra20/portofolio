import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Sky Was Never Real',
  description: 'Every miracle has a price. Every heaven has a secret. An original cinematic dark-fantasy artwork.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
