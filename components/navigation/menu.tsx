"use client"
import { Calendar, Home, Inbox, Search, Settings, LogOut } from "lucide-react"
import { useThemeContext } from "../context/themeWrapper"
import handleLogout from "@/app/actions/logout"
import { checkLogIn } from "@/app/actions/login"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"



import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter
} from "@/components/ui/sidebar"
import path from "path"

// Menu items.
const items = [
  {
    title: "Dashboard",
    url: "#",
    icon: Home,
  },
  {
    title: "Connect",
    url: "#",
    icon: Inbox,
  },
  {
    title: "Calendar",
    url: "#",
    icon: Calendar,
  },
  {
    title: "Search",
    url: "#",
    icon: Search,
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },


]

export function AppSidebar() {
  const {bgWhite} = useThemeContext();
  const pathname = usePathname();
  const page = pathname.split("/")[pathname.split("/").length - 1]
  
  
 

 
  
  

  return (
    <Sidebar
   
    >
      <SidebarContent className={`${bgWhite? "bg-white":"bg-black"} border-black`} >
        <SidebarGroup >
          <SidebarGroupLabel className={bgWhite? "text-black": "text-white"}>Application</SidebarGroupLabel>
          <SidebarGroupContent className="h-full">
            <SidebarMenu className="flex flex-col h-full">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon className={bgWhite? "text-black": "text-white"} />
                      <span className={bgWhite? "text-black": "text-white"}>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      {(page != "login" && page != "register") && (
      <SidebarFooter className={bgWhite ? "bg-white" : "bg-black"}>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild onClick={() => handleLogout()}>
              <a href="#">
                <LogOut className={bgWhite ? "text-black" : "text-white"} />
                <span className={bgWhite ? "text-black" : "text-white"}>LogOut</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      )}
    </Sidebar>

      

    

  )
}