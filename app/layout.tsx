import { ReactNode } from "react";
import Navbar from "@/components/layout/Navabar";
import Footer from "@/components/layout/Footer";
import { ToastProvider } from "@/components/hooks/use-toast";
import { Toaster } from "@/components/ui/Toaster";
import MotionLayout from "@/components/animations/MotionLayout";
import "./globals.css";


export const metadata={
  title:"TaskFlow",
  description:"Dérez vos projets facilement",
}
import { Inter } from 'next/font/google'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="flex flex-col min-h-screen">
        <ToastProvider>
          <Navbar />
          <main className="flex-grow pb-24">
            <MotionLayout>
              {children}
            </MotionLayout>
          </main>
          <Footer className="mt-12" />
          <Toaster />
        </ToastProvider>
      </body>
    </html>
  );
}
