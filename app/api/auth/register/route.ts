import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongo';
import User from '@/models/auth';
 

import 'dotenv/config'


import sendMail from '@/lib/sendEmail'
import crypto from 'crypto'
import { sendVerification } from '@/lib/sendEmail';


 




export async function POST(req){
  
  try {
    await connectDB();
    const token = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
    
    const {email, password, notification} = await req.json();
    console.log(email, password, notification)
    
    
    
    const userExists = await User.findOne({ email, isVerified: true });
    
    if (userExists) {
      return NextResponse.json({ message: "User already exists", status: 400, success: false });
    }
    const user = await User.create({email, password, notification, isVerified: false, verifyToken: hashedToken, tokenExpiryDate: Date.now() + 1000 * 60 * 60});
    
    await sendVerification(`http://localhost:3000/api/auth/verifyUser?token=${token}`, email);
   
    const res = NextResponse.json({
      message: "Account created successfully",
      success: true,
      status: 200,
      
      email
    });
    res.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Internal Server Error", status: false, success: false });
  }
};









