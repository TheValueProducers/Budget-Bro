import connectDB from "../infrastructure/db/mongoose";
import { MongooseUserRepository } from "../infrastructure/repos/MongooseUserRepository";
import { ResendEmailSender } from "../infrastructure/email/ResendEmailSender";
import { BcryptPasswordHasher } from "../infrastructure/auth/BcryptPasswordHasher";
import { RegisterUser } from "../core/usecases/RegisterUser";
import { LoginUser } from "../core/usecases/LoginUser";
import { VerifyGoogleUser } from "../core/usecases/VerifyGoogleUser";

export async function createRegisterUserUseCase() {
  await connectDB();
  const repo = new MongooseUserRepository();
  const emailSender = new ResendEmailSender();
  const passwordHasher = new BcryptPasswordHasher();
  const usecase = new RegisterUser(repo, emailSender, passwordHasher);
  return usecase;
}

export async function createLoginUserUseCase() {
  await connectDB();
  const repo = new MongooseUserRepository();
  const passwordHasher = new BcryptPasswordHasher();
  const usecase = new LoginUser(repo, passwordHasher);
  return usecase;
}

export async function createVerifyGoogleUserUseCase() {
  await connectDB();
  const repo = new MongooseUserRepository();
  const usecase = new VerifyGoogleUser(repo);
  return usecase;
}
