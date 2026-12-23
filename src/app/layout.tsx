import { home, name } from "@/lib/portfolio";
import type { Metadata } from "next";
import "./globals.css";
import "./portfolio.css";
import HeaderNavigation from "@/components/sections/header-navigation";
import Footer from "@/components/sections/footer";
import { ThemeProvider } from "next-themes";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL(home),
  authors: [{ name, url: home }],
  creator: name,
  verification: {
    google: "yakUQOn63Y6aJahxN-pm01xVBV8JyfV1KTyh6iEi8Z4",
    other: { "msvalidate.01": "12BA35FA7E2F34827446AA7DF39B8D03" },
  },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {process.env.NODE_ENV === "development" && (
            <>
              <ErrorReporter />
              <Script
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/route-messenger.js"
                strategy="afterInteractive"
                data-target-origin="*"
                data-message-type="ROUTE_CHANGE"
                data-include-search-params="true"
                data-only-in-iframe="true"
                data-debug="true"
              />
              <VisualEditsMessenger />
            </>
          )}
          <div id="home" data-symbiote-root="" className="folio">
            <div className="sheet">
              <HeaderNavigation />
              <div className="reading">{children}<Footer /></div>
            </div>
          </div>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
