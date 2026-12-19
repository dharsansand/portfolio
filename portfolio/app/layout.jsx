import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://dharsanportfolio.vercel.app"),
  title: {
    default: "Dharsan S | Full Stack Developer & Web Engineering", // 50 characters
    template: "%s | Dharsan S",
  },
  description:
    "Official portfolio of Dharsan S, a Full Stack MERN Developer specializing in enterprise ERP/CRM web applications and scalable software solutions.", // 145 characters
  authors: [{ name: "Dharsan S", url: "https://dharsanportfolio.vercel.app/" }],
  creator: "Dharsan S",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "K1vqH0sok45NvgA_Kv251M7vpPmHeC_M7r1aSIMazrY",
  },
  openGraph: {
    siteName: "Dharsan S Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
