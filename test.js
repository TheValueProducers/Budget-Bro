import "dotenv/config"

// const url = "https://api.finicity.com/aggregation/v2/partners/authentication"

const appKey = process.env.MASTERCARD_APPKEY
const partnerId = process.env.MASTERCARD_PARTNER_ID
const partnerSecret = process.env.MASTERCARD_SECRET

// console.log(appKey, partnerId, partnerSecret)

// async function authenticateFinicity() {
//   try {
//     const response = await fetch(url, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "Finicity-App-Key": appKey,
//         "Accept": "application/json",
//       },
//       body: JSON.stringify({
//         partnerId,
//         partnerSecret,
//       }),
//     })

//     const rawText = await response.text()

//     console.log("Status:", response.status)
//     console.log("Raw response:", rawText)

//     try {
//       const data = JSON.parse(rawText)
//       console.log("Parsed JSON:", data)
//     } catch {
//       console.log("Response was not JSON.")
//     }
//   } catch (error) {
//     console.error("Error calling Finicity API:", error)
//   }
// }


let cachedToken = null
let expiresAt = 0

// export interface AuthenticatePartnerData {
//   partnerId: string;
//   partnerSecret: string;
//   appKey: string;
// }

// Call getFinicityAccessToken everytime trying to access the API



async function getFinicityAccessToken() {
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

// authenticateFinicity()
const url = "https://api.finicity.com/aggregation/v2/customers/testing"

// const appKey = process.env.FINICITY_APP_KEY
const appToken = await getFinicityAccessToken()

async function createTestCustomer() {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Finicity-App-Key": appKey,
        "Finicity-App-Token": appToken
      },
      body: JSON.stringify({
        username: "customerusername1"
      })
    })

    const text = await response.text()

    console.log("Status:", response.status)
    console.log("Body:", text)

    try {
      const json = JSON.parse(text)
      console.log("Parsed JSON:", json)
    } catch {
      console.log("Response was not JSON")
    }

  } catch (error) {
    console.error("Request failed:", error)
  }
}

createTestCustomer()