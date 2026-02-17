"use server"
import { redirect } from "next/navigation"
import User from "@/models/auth"
import connectDB from "@/lib/mongo"
export default async function Verify({
  searchParams,
}: {
  searchParams: { token?: string }
}) {

  await connectDB();
  const token = searchParams.token
  const dbToken = await User.findOne({token})
  
 

  if (!dbToken) {
    return <p>Invalid token</p>
  }
  dbToken.isVerified = true
  await dbToken.save()


  redirect("/login")
}