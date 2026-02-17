"use client"
import { SidebarTrigger } from "../ui/sidebar"
import { Switch } from "@/components/ui/switch"
import { useThemeContext } from "../context/themeWrapper"

export default function TopBar(){
    const {bgWhite, setBgWhite} = useThemeContext();

    return(
        <div className={`m-0 sticky top-0 z-10 flex justify-between items-center ${bgWhite? "bg-white": "bg-black"}`}>
            <SidebarTrigger className={`${bgWhite? "text-black ": "text-white"}`} />
            <Switch className="mr-1" onClick={() => setBgWhite(!bgWhite)}/>

        </div>
    )
    
}