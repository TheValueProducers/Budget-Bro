"use server"
import "dotenv/config"
import { createAuthenticatePartnerUseCase } from "@/composition/authenticatePartnerFactory"
let cachedToken: string | null = null
let expiresAt = 0

// export interface AuthenticatePartnerData {
//   partnerId: string;
//   partnerSecret: string;
//   appKey: string;
// }

// Call getFinicityAccessToken everytime trying to access the API



export async function getFinicityAccessToken() {
  if (cachedToken && Date.now() < expiresAt) {
    return cachedToken
  }

  const partnerId = process.env.MASTERCARD_PARTNER_ID
  const partnerSecret = process.env.MASTERCARD_SECRET
  const appKey = process.env.MASTERCARD_APPKEY

  if (!partnerId || !partnerSecret || !appKey) {
    throw new Error("Missing Finicity environment variables")
  }

  const usecase = await createAuthenticatePartnerUseCase();
  const res = await usecase.execute({
    partnerId,
    partnerSecret,
    appKey
  })
  


  if (!res.success) {
    throw new Error("Failed to authenticate with Finicity")
  }

  cachedToken = res.token
  expiresAt = Date.now() + 3600 * 1000 // Expires one hour later (3600 seconds * 1000 ms)
  return cachedToken
}