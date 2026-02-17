import { NextRequest, NextResponse } from "next/server";
import { redirect } from 'next/navigation';
import connectDB from "@/lib/mongo";
import User from "@/models/auth";
import crypto from "crypto";
import { cookies } from "next/headers";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    console.log("I'm HERHEHRHEH")
    const token = req.nextUrl.searchParams.get("token");

    if (!token) {
      return NextResponse.json(
        { message: "Token missing", success: false },
        { status: 400 }
      );
    }

    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await User.findOne({
      verifyToken: hashedToken,
      tokenExpiryDate: { $gt: Date.now() },
    });

    if (!user) {
      return NextResponse.json(
        { message: "Invalid or expired token", success: false },
        { status: 400 }
      );
    }

    user.isVerified = true;
    user.verifyToken = undefined;
    user.tokenExpiryDate = undefined;

    await user.save();

    return NextResponse.redirect("http://localhost:3000/api/auth/login");
 
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Internal server error", success: false },
      { status: 500 }
    );
  }
}