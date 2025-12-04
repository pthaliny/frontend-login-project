"use client";
import Link from "next/link";
import { postLoginFunction } from "../../services/APIService";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
    const router = useRouter(); 

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function btnPostFunctionClick(e) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = await postLoginFunction({ email, password });
            console.log(data);
            setSuccessMessage(data.msg);

            // Aguarda um pequeno tempo para mostrar a mensagem e redireciona
            setTimeout(() => {
                router.push('/welcome');
            }, 600);

        } catch (err) {
            setError(err.message);
            console.error(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <div className="h-screen wrapper flex flex-col justify-center items-center">
                <form action="">
                    <h1>Login</h1>
                    <div className="input-box">
                        <input
                            type="text"
                            placeholder="E-mail"
                            data-cy="login-email-field"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className='input-box'>
                        <input
                            type="password"
                            placeholder="Senha"
                            data-cy="login-password-field"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        {successMessage && (
                            <div className="success">
                                {successMessage}
                            </div>
                        )}

                        {error && (
                            <div className="error" data-cy="error-message-login">
                                {error}
                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="btn"
                        data-cy="login-button"
                        onClick={btnPostFunctionClick}
                        disabled={loading}
                    >
                        {loading ? 'Por favor aguarde...' : 'Entrar'}
                    </button>

                    <div className="register-link">
                        <p>
                            Não tem uma conta?ㅤ
                            <Link href="/register" data-cy="register-button">Crie agora!</Link>
                        </p>
                    </div>
                </form>
            </div>
        </>
    );
}