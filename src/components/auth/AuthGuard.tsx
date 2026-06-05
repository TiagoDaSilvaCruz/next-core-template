import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"

type Props = {
  children: React.ReactNode
  allowedRoles?: string[]
}

export default async function AuthGuard({
  children,
  allowedRoles,
}: Props) {
  const session = await auth()

  // 🔒 usuário não logado
  if (!session) {
    redirect("/login")
  }

  // 🧠 role check (opcional)
  // if (allowedRoles?.length) {
  //   const role = session.user?.role
  //   if (!role || !allowedRoles.includes(role)) {
  //     redirect("/unauthorized")
  //   }
  // }

  return <>{children}</>
}