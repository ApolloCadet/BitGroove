import type { Metadata } from "next";
import "../styles/globals.scss";
import { PixelVinyl } from "@/icons";
import { Sidebar } from "@/components/sidebar";
import { MobileNav } from "@/components/mobileNav";
import { Header } from "@/components/header";
import { AppDataProvider } from "@/components/appDataProvider";

export const metadata: Metadata = {
  title: "Bit Groove",
  description: "Local vinyl collection manager",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  return (
    <html lang="en">
      <link rel="icon" type="image/png" href="/favicon.png" />
      <body>
        <div style={{ display: 'flex', minHeight: '100vh', background: '#24243A' }}>
          {/* Desktop Sidebar */}
          <div className="hidden md:block" style={{ width: 220, flexShrink: 0 }}>
            <Sidebar />
          </div>

          {/* Main */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Header />
            <AppDataProvider>
              <main style={{ flex: 1, overflow: 'auto', paddingBottom: 30 }}>
                {children}
              </main>
            </AppDataProvider>
          </div>

          {/* Mobile nav */}
          <div className="md:hidden">
            <MobileNav />
          </div>
        </div>
      </body>
    </html>
  );
}