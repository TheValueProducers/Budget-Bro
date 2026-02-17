"use server"
import { Button, ButtonWithIcon } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

import { cookies } from "next/headers"
import ConfirmationField from "@/components/auth/ConfirmationField"
import sendEmail from "@/lib/sendEmail"
import crypto from "crypto"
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
import User from "@/models/auth"
import { redirect } from 'next/navigation';




export default async function Confirmation() {
  const cookieStore = await cookies()
  const email = cookieStore.get("verify_email")?.value;
  if (!email) redirect("/register")


  
  return(
      <ConfirmationField />
  )
}
