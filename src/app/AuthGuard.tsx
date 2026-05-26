import { auth } from '@/auth'
import { redirect } from 'next/navigation'

export default async function AuthGuard(
    { children }: Readonly <{ children: React.ReactNode }>
) 
{
    const userAuth = await auth()

    if (!userAuth) {
        redirect("/login")
    } 

    return children
}