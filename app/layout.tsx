import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider, BookmarkProvider, SearchProvider, FilterOptionsProvider } from '@/contexts';

export const metadata: Metadata = {
  title: 'JobFinder - Find Your Dream Tech Job',
  description: 'Search and discover tech jobs from top companies.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <FilterOptionsProvider>
            <BookmarkProvider>
              <SearchProvider>{children}</SearchProvider>
            </BookmarkProvider>
          </FilterOptionsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
