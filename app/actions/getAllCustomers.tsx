"use server"

import { auth } from "@/lib/auth";
import { createGetAllCustomerByEmailUseCase } from "@/composition/getAllCustomerByEmailFactory";

export async function getAllCustomersByEmail() {
  const session = await auth();
  const email = session?.user?.email;

  if (!email) {
    throw new Error("Unauthorized: missing session email");
  }

  const usecase = await createGetAllCustomerByEmailUseCase();
  const result = await usecase.execute(email);
  
  return result;
}
