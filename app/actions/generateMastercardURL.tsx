"use server"
import "dotenv/config"

import { getFinicityAccessToken } from "@/lib/getFinicityToken"
import { createGenerateMastercardURLUseCase } from "@/composition/generateMastercardURLFactory"

export async function generateMastercardURL(customerId: string) {
  const token = await getFinicityAccessToken()
  const usecase = createGenerateMastercardURLUseCase()

  const appKey = process.env.MASTERCARD_APPKEY
  const partnerId = process.env.MASTERCARD_PARTNER_ID

  if (!appKey) {
    throw new Error("Missing MASTERCARD_APPKEY environment variable")
  }

  if (!partnerId) {
    throw new Error("Missing MASTERCARD_PARTNERID environment variable")
  }

  const result = await usecase.execute({
    appKey,
    appToken: token,
    partnerId,
    customerId
  })

  console.log(result)
  return result
}
