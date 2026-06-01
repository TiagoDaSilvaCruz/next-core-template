import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'

export default async function AuthGuard(
    { children, allowedRoles }: Readonly <{ children: React.ReactNode; allowedRoles?: string[] }>,
) 
{
    const userAuth = await auth()
    //const userRole = userAuth.user.role

    if (!userAuth) {
        const headersList = await headers()
        const pathname = headersList.get('next-url') || '/'

        const reason = 'session_expired' // example reason, you can customize this based on your auth logic

        redirect(`/login?callbackUrl=${encodeURIComponent(pathname)}&reason=${reason}`)
    }

    /*if (allowedRoles && !allowedRoles.includes(userRole)) {
        redirect("/unauthorized")
    }*/

    return children
}

/*5. Tratamento de Erros Resiliente (Fallbacks)
Garante que a aplicação não exiba uma tela branca ou um erro crônico do servidor (500) se o banco de dados ou o provedor OAuth falharem momentaneamente.

A Estratégia: Isole falhas críticas na comunicação de dados.

A Lógica: Utilize blocos normais de tratamento de erro ou configure um arquivo error.tsx no mesmo nível do Layout que envelopa o guarda, capturando falhas de requisição de forma elegante.


POR EXEMPLO VERIFICAR SE O OUTAUTH FALHOU OU SE O BANCO DE DADOS ESTÁ INACESSÍVEL, E REDIRECIONAR PARA UMA PÁGINA DE ERRO PERSONALIZADA OU EXIBIR UMA MENSAGEM AMIGÁVEL AO USUÁRIO, EM VEZ DE DEIXAR A APLICAÇÃO QUEBRAR.  

*/