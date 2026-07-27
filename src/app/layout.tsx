import type { Metadata } from "next";
import { Inter, Poppins, Montserrat } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({ 
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const montserrat = Montserrat({ 
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ramyaa Electro Gear Pvt. Ltd. - Industrial Electrical Solutions",
  description: "Manufacturer of Transformers, Servo Stabilizers, Industrial Control Panels, UPS Systems, Railway Electrical Equipment, Battery Chargers and Complete Industrial Power Solutions. 25+ Years of Excellence.",
  keywords: "Transformers, Servo Stabilizers, Control Panels, UPS Systems, Railway Electrical Equipment, Battery Chargers, Industrial Power Solutions, Chennai, Tamil Nadu, India",
  authors: [{ name: "Ramyaa Electro Gear Pvt. Ltd." }],
  creator: "Ramyaa Electro Gear Pvt. Ltd.",
  publisher: "Ramyaa Electro Gear Pvt. Ltd.",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://ramyaaelectro.com"),
  openGraph: {
    title: "Ramyaa Electro Gear Pvt. Ltd. - Industrial Electrical Solutions",
    description: "Leading manufacturer of industrial electrical equipment with 25+ years of excellence.",
    url: "https://ramyaaelectro.com",
    siteName: "Ramyaa Electro Gear Pvt. Ltd.",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramyaa Electro Gear Pvt. Ltd. - Industrial Electrical Solutions",
    description: "Leading manufacturer of industrial electrical equipment with 25+ years of excellence.",
  },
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
    google: "your-google-verification-code",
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
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://ramyaaelectro.com" />
      </head>
      <body className={`${inter.variable} ${poppins.variable} ${montserrat.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
