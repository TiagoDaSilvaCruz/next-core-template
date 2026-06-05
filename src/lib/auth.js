import NextAuth from "next-auth"
import GitHub from "next-auth/providers/github"
import Google from "next-auth/providers/google"

import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  session: {
    strategy: "jwt", // "database" or "jwt" (default: "jwt") 
    maxAge: 60 * 60 * 24, // 1 day in seconds
    updateAge: 60 * 60, // 1 hour in seconds
  },

  pages: { // Custom pages for authentication
    signIn: "/signin", // Custom sign-in page
    signOut: "/auth/signout", // Custom sign-out page
    error: "/auth/error", // Error page URL (optional)
  },

  events: { // evento para monitorar ações de autenticação

  },

  jwt: { // Configurações para JSON Web Tokens, usado quando a estratégia de sessão é "jwt"

  },

  cookies: { // Configurações para cookies de autenticação

  },

  adapter: PrismaAdapter(prisma),

  secret: process.env.NEXTAUTH_SECRET, // Chave secreta para criptografar tokens e sessões

  debug: process.env.NODE_ENV === "development", // Ativa logs detalhados em ambiente de desenvolvimento

})


/* NextAuth({
  providers: [],
  session: {},
  callbacks: {}, complexo estudar mais tarde
  pages: {},
  events: {},
  jwt: {},
  cookies: {}, complexo estudar mais tarde
  adapter: {},
  secret: "", 
  trustHost: true, confiança no host, útil para desenvolvimento local
  debug: true, ativa logs detalhados para depuração
})*/