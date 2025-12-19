import type { Metadata } from "next";
import Script from "next/script";
import AppFooter from "./(site)/_components/AppFooter";
import AppHeader from "./(site)/_components/AppHeader";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://diagimage.com"),
  title: "diag image | Secure Imaging Diagnostics for U.S. Teams",
  description:
    "diag image delivers compliant medical image upload, review, and collaboration workflows built for U.S. healthcare teams.",
  keywords: [
    "diag image",
    "medical imaging upload",
    "radiology collaboration",
    "HIPAA compliant platform",
  ],
  openGraph: {
    title: "diag image",
    description: "Simplify diagnostic imaging collaboration with a HIPAA-aligned upload workspace.",
    type: "website",
    images: ["https://r2bucket.diagimage.com/logo/diagimage.ico"],
  },
  icons: {
    icon: [{ url: "https://r2bucket.diagimage.com/logo/diagimage.ico", type: "image/svg+xml" }],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="page">
        <AppHeader />
        <main className="content">{children}</main>
        <AppFooter />
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="ujqPs27CXsnbzjbvTbIkDg"
          strategy="afterInteractive"
        />
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js?client=ca-pub-6581885234407347"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
