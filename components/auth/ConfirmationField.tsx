"use client"
import { Button, ButtonWithIcon } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { useContext, useState } from "react"
import { useThemeContext } from "../context/themeWrapper"
import sendEmail from "@/lib/sendEmail"
import axios from "axios"
import { sendVerification } from "@/app/actions/confirmation"



import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"





export default function ConfirmationField() {
    const {bgWhite} = useThemeContext()


 

  
    return (
        <div className="w-full h-full flex justify-center items-center absolute">
        <form className={` w-2/3 h-2/3 flex flex-col justify-center items-center rounded-5xl`}>
            <FieldGroup className=" h-2/3 flex flex-col justify-center items-center rounded-5xl">
                <FieldLabel className={`text-xl ${bgWhite? 'text-black': 'text-white'}`}>A confirmation has been sent to your email. Please confirm!</FieldLabel>
                <Button onClick = {() => sendVerification()} className={` w-40 text-xl ${bgWhite? `bg-black text-white `: `bg-white text-black hover:bg-gray-100 `}`}>Re-Send Code</Button>
            
            
            </FieldGroup>
        </form>
        </div>
    )
}
