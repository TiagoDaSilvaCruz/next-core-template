import { signIn } from "@/auth"

export default function LoginButton() {
  return (
    <form
      action={async () => {
        "use server"
        await signIn("github")
      }}
    >
      <button type="submit">
        Login Github
      </button>
    </form>
  )
}