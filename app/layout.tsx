"use server"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/navigation/menu"
import { Label } from "@/components/ui/label"
import {ThemeProvider}  from "@/components/context/themeWrapper";
import TopBar from "@/components/background/TopBar";


import { Inter } from "next/font/google";
import StarryNight from "../components/background/home"
import './globals.css';

const inter = Inter({subsets:['latin'],variable:'--font-sans'});





export default async function Layout({ children }: { children: React.ReactNode }) {
  

  
  
  return (
    <html className={inter.variable}>
      
        <body className="flex">
          <ThemeProvider>
            <SidebarProvider>
              <AppSidebar />
              <main className={`relative flex-1`}>
                  
                  <TopBar />
                  <StarryNight/>
                  {children}
              </main>
            </SidebarProvider>
            
        </ThemeProvider>    
        </body>

      

    </html>
      
  )
}