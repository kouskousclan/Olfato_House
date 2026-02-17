'use client'

import { useActionState } from 'react'
import { authenticate } from '@/app/lib/actions'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { Label } from '@/components/ui/label'

export default function LoginPage() {
    const [errorMessage, dispatch, isPending] = useActionState(
        authenticate,
        undefined
    )

    return (
        <div className="flex h-screen items-center justify-center bg-[#0a0a0a]">
            <div className="w-full max-w-md space-y-8 p-8 bg-[#121212] border border-gray-800 rounded-sm shadow-2xl">
                <div className="text-center">
                    <h1 className="font-serif text-3xl text-luxury-gold tracking-widest mb-2">OlfatO</h1>
                    <p className="text-gray-400 text-xs uppercase tracking-[0.2em]">Administration</p>
                </div>

                <form action={dispatch} className="space-y-6 mt-8">
                    <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-wider text-gray-400">Email</Label>
                        <Input
                            name="email"
                            type="email"
                            required
                            className="bg-[#0a0a0a] border-gray-800 text-white focus-visible:ring-luxury-gold"
                            placeholder="admin@olfato.com"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-wider text-gray-400">Mot de passe</Label>
                        <Input
                            name="password"
                            type="password"
                            required
                            className="bg-[#0a0a0a] border-gray-800 text-white focus-visible:ring-luxury-gold"
                            placeholder="••••••••"
                        />
                    </div>

                    {errorMessage && (
                        <div className="text-red-400 text-xs text-center bg-red-900/10 p-2 border border-red-900/20">
                            {errorMessage}
                        </div>
                    )}

                    <Button
                        type="submit"
                        disabled={isPending}
                        className="w-full bg-luxury-gold hover:bg-white text-black font-semibold tracking-widest uppercase transition-all"
                    >
                        {isPending ? 'Connexion en cours...' : 'Se connecter'}
                    </Button>
                </form>
            </div>
        </div>
    )
}
