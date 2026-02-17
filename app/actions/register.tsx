"use server"
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongo';
import User from '@/models/auth';
 
import 'dotenv/config'
import sendMail from '@/lib/sendEmail'
import crypto from 'crypto'
import sendEmail from '@/lib/sendEmail';
import {cookies} from "next/headers";
import {redirect} from "next/navigation"


 


export default async function handleSubmit(formData: FormData){
    
    await connectDB();
    const email = formData.get("email");
    const password = formData.get("password");
    const notification = formData.get("notification") == "on";

    const token = crypto.randomBytes(32).toString("hex")
    const user = await User.create({
      email, password, notification, isVerified: false, token

    })
    const link = `http://localhost:3000/register/verify?token=${token}`
    await sendEmail(link, email);

    
    if (user) {
      const cookieStore = await cookies();
      cookieStore.set("verify_email", email as string , {
        httpOnly: true,
        secure: true,
        maxAge: 60 * 60,
        path: "/"

      })
      redirect("/register/confirmation");
    }
    else console.log(user)

    

    
  }




