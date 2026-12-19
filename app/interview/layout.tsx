import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'On mentorship and design: Thinkful interview',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
