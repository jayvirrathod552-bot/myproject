import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import AIChatbot from "@/components/AIChatbot";

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: "DROPSHIP | Modern AI eCommerce India",
  description: "Experience the future of shopping with DROPSHIP. AI-powered product discovery, problem-solving gadgets, and premium fashion with lightning-fast delivery in India.",
  keywords: ["ecommerce", "ai shopping", "gadgets india", "dropshipping", "problem solving products", "premium fashion"],
  authors: [{ name: "DROPSHIP Team" }],
  openGraph: {
    title: "DROPSHIP | AI-Powered eCommerce",
    description: "Discover viral gadgets and premium tools curated by AI.",
    url: "https://dropship-ai.com",
    siteName: "DROPSHIP",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DROPSHIP | Future of AI Shopping",
    description: "Find your next favorite gadget with our AI assistant.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "OnlineStore",
              "name": "DROPSHIP",
              "description": "AI-Powered eCommerce platform for gadgets and fashion.",
              "url": "https://dropship-ai.com",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://dropship-ai.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
      </head>
      <body>
        <div className="bg-blobs">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <div className="blob blob-3"></div>
        </div>
        <ClerkProvider>
          <ThemeProvider>
            <LanguageProvider>
              <AuthProvider>
                <CartProvider>
                  <Navbar />
                  <main style={{ paddingTop: '70px', minHeight: '100vh' }}>
                    {children}
                  </main>
                  <Footer />
                  <AIChatbot />
                </CartProvider>
              </AuthProvider>
            </LanguageProvider>
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
