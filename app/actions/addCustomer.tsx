"use server"
import "dotenv/config"

import { getFinicityAccessToken } from "@/lib/getFinicityToken"
import { auth } from "@/lib/auth"
import { createAddTestCustomerUseCase } from "@/composition/addTestCustomerFactory"

export async function addTestCustomer(username: string) {
  const session = await auth()
  const email = session?.user?.email
 
  if (!email) {
    throw new Error("Unauthorized: missing session email")
  }

  const token = await getFinicityAccessToken()
 
  const usecase = await createAddTestCustomerUseCase()

  const appKey = process.env.MASTERCARD_APPKEY
  if (!appKey) {
    throw new Error("Missing MASTERCARD_APPKEY environment variable")
  }
  console.log(username)
  const result = await usecase.execute({
    appKey,
    appToken: token,
    username
  }, email)
  console.log(result)
  return result
}