import { auth } from '@/auth'

export default async function UserAvatar() {
    const userAuth = await auth()

    if (!userAuth) {
        return null
    }

    return (
        <a href="/profile" className="flex items-center space-x-2">
            <img
                src={userAuth.user?.image || "guest.png"}
                alt={userAuth.user?.name || "Guest"}
                className="w-8 h-8 rounded-full"
            />
        </a>
    )
}