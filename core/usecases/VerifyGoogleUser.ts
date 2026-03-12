import { User } from "../entities/User";
import { UserRepository } from "../ports/UserRepository";

export interface GoogleSignInData {
  email: string;
  googleId: string;
  name?: string;
}

export type GoogleSignInResult = 
  | { success: true; user: User }
  | { success: false; error: string };

export class VerifyGoogleUser {
  constructor(private userRepo: UserRepository) {}

  async execute(data: GoogleSignInData): Promise<GoogleSignInResult> {
    // Check if user exists by email
    const existingUser = await this.userRepo.findByEmail(data.email);
    
    if (!existingUser) {
      return { 
        success: false, 
        error: "User does not exist. Please register first." 
      };
    }

    // Check if user is verified
    if (!existingUser.isVerified) {
      return { 
        success: false, 
        error: "User is not verified. Please check your email." 
      };
    }

    // User exists and is verified, allow sign-in
    return {
      success: true,
      user: existingUser,
    };
  }
}
