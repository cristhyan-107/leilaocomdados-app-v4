import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// This component acts as a redirect or landing page for /dashboard
// Currently, the request says "Após login: Redirecionar para /dashboard"
// But the app has its own structure. I will make this redirect to /projecao or act as a wrapper.
// Given requirement "Se o usuário NÃO estiver logado: Bloquear acesso ao /dashboard",
// I'll make this a simple welcome page or just redirect to the main app view if it's cleaner.
// User requirement: "Create /dashboard".

export default function Dashboard() {
    const navigate = useNavigate();

    useEffect(() => {
        // Automatically redirect to the main functioning part of the app
        // or show a dashboard summary if one existed.
        // For now, let's redirect to 'projecao' as it's the first tab.
        navigate('/projecao', { replace: true });
    }, [navigate]);

    return (
        <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
            <p>Redirecionando para o painel...</p>
        </div>
    );
}
