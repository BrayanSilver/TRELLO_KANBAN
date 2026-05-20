import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Trello Clone — Quadros Kanban',
  description: 'Clone do Trello com Next.js, React, TypeScript e NestJS',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
