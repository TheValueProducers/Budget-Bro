import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"
import { createLoginUserUseCase } from "@/composition/registerUserFactory"

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  debug: true,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    Credentials({
      async authorize(credentials) {
      
          const email = credentials?.email as string | undefined
          const password = credentials?.password as string | undefined
          
          if (!email || !password) return null

          const usecase = await createLoginUserUseCase()
          const user = await usecase.execute({ email, password })
          console.log("User Here...")
          console.log(user)
          console.log("User Not Here...")
          if (!user.success) throw new Error(user.error)

         
          return {
            _id: String(user.user._id),
            email: user.user.email,
          }
     
      },
    }),
  ],

  session: { strategy: "jwt" },

  callbacks: {
    async jwt({ token, account, user }) {
      if (account?.provider === "google") {
        console.log("Provider GOOGLE")
      }
      console.log("USer is...")
      console.log(user)
      if (user) {
        token.email = user.email
        token.uid = (user as any)._id
      }

      if (account) {
        token.provider = account.provider
        token.providerAccountId = account.providerAccountId
      }

      return token
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.email = token.email as string
        ;(session.user as any).id = token.uid as string | undefined
        ;(session.user as any).provider = token.provider as string | undefined
        ;(session.user as any).providerAccountId =
          token.providerAccountId as string | undefined
      }

      return session
    },
  },
})