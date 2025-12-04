"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { logout } from "../../services/APIService";
import { useRouter } from "next/navigation";

export default function WelcomePage() {
    const router = useRouter(); 
    const [loading, setLoading] = useState(false);

    const handleLogout = () => {
        setLoading(true);
        logout(); // remove token
        router.push("/"); // redireciona para login
    }

    return (
        <div className="h-screen wrapper flex flex-col justify-center items-center">
            <h1 className="text-left">
                ㅤㅤBem-vindo!ㅤㅤ
            </h1>

            <Image 
                src="/images/ggj-cyberpunk.png"
                alt=":)"
                width={364}
                height={364}
            />

            <p className="text-center max-w-md mx-auto leading-relaxed">
                Caso queira sair, clique no botão abaixo.
            </p>

            <button
                type="button"
                className="btn"
                onClick={handleLogout}
                disabled={loading}
            >
                {loading ? 'Saindo...' : 'Sair'}
            </button>
        </div>
    )
}
