import { Dancing_Script as LogoFont } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "../components/ThemeProvider";

const dancingScript = LogoFont({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-logo", 
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dancingScript.variable}`} suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}