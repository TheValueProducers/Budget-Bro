"use server"
import { cookies } from "next/headers"
import crypto from "crypto"
import User from "@/models/auth"
import sendEmail from "@/lib/sendEmail";
import connectDB from "@/lib/mongo";
export async function sendVerification(){
    await connectDB();
    const cookieStore = await cookies();
    const email = cookieStore.get("verify_email")?.value;

    const token = crypto.randomBytes(32).toString("hex")
    await User.updateOne({email}, {$set: {token}})
    const link = `http://localhost:3000/register/verify?token=${token}`
    await sendEmail(link, email);
}