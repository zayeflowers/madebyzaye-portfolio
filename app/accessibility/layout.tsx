import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accessibility statement · Made By Zaye',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
