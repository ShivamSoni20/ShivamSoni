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
  title: "Shivam Soni — AI Engineer",
  description:
    "Shivam Soni is an AI engineer based in Indore, India, building autonomous agents, MCP systems, and production AI workflows with experience in Web3.",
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
          <ErrorReporter />
          <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
          <div id="home" data-symbiote-root="" className="folio">
            <div className="sheet">
              <HeaderNavigation />
              <div className="reading">{children}<Footer /></div>
            </div>
          </div>
          <VisualEditsMessenger />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
