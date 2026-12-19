import type { Metadata } from 'next';

export const metadata: Metadata = {
  // Absolute: a parent folder's layout title would otherwise drop the root template.
  title: { absolute: 'The Hall Sisters: a Texas true crime story · Made By Zaye' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
