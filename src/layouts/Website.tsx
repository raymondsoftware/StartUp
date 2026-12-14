import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface WebsiteProps {
  children: ReactNode;
  className?: string;
}

/** Full-height page shell; RootLayout puts the header, page and footer inside it. */
export default function Website({ children, className }: WebsiteProps) {
  return <div className={cn('min-h-screen bg-background flex flex-col', className)}>{children}</div>;
}
