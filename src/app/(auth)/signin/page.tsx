import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import SignInClient from "@/components/auth/SignInClient"

export default async function sigin() {
  const session = await auth()

  if (session) {
    redirect("/")
  }

  return <SignInClient />
}