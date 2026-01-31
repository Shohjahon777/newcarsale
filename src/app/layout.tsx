import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "CarSale Analytics",
  description: "Comprehensive CRM system for automotive dealers",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  minimumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="overscroll-none" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#8b5cf6" />
        {/* Script to prevent flash on load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const savedTheme = localStorage.getItem('theme-store');
                  if (savedTheme) {
                    const parsed = JSON.parse(savedTheme);
                    if (parsed.state && parsed.state.mode === 'dark') {
                      document.documentElement.classList.add('dark');
                    }
                  }
                } catch (e) {}
              })();
            `
          }}
        />
        <style>{`
          :root {
            --safe-area-inset-top: env(safe-area-inset-top, 0px);
            --safe-area-inset-bottom: env(safe-area-inset-bottom, 0px);
          }
          
          html {
            background-color: #ffffff;
          }
          
          html.dark {
            background-color: #0a0a0a;
          }
        `}</style>
      </head>
      <body
        className="antialiased touch-manipulation"
        style={{ 
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif'
        }}
      >
        <Providers>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
