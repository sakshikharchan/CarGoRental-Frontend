import { useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

/**
 * Backend redirects here after OAuth success with tokens in URL params.
 * We read them, call login(), then navigate to the dashboard.
 */
export default function OAuthCallbackPage({ onDone }) {
    const { login } = useAuth();

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const accessToken = params.get('accessToken');
        const refreshToken = params.get('refreshToken');
        const role = params.get('role');
        const userId = params.get('userId');
        const fullName = params.get('fullName');
        const email = params.get('email');
        const error = params.get('error');

        if (error) {
            console.error('OAuth error:', error);
            // Redirect back to register with error message
            window.location.href = '/register?error=' + encodeURIComponent(error);
            return;
        }

        if (accessToken && role) {
            const userData = { userId, fullName, email };
            login(userData, accessToken, refreshToken);
            // Reuse your existing onDone(role) — goes to correct dashboard
            onDone?.(role);
        } else {
            window.location.href = '/register?error=OAuth+failed';
        }
    }, []);

    return (
        <div style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center',
            justifyContent: 'center', background: '#0a0a12', color: '#fff',
            fontFamily: 'sans-serif', flexDirection: 'column', gap: 16
        }}>
            <div style={{
                width: 40, height: 40, border: '3px solid rgba(139,92,246,0.3)',
                borderTop: '3px solid #a855f7', borderRadius: '50%',
                animation: 'spin 0.8s linear infinite'
            }} />
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            <p style={{ color: 'rgba(200,170,255,0.6)', fontSize: 14 }}>
                Signing you in…
            </p>
        </div>
    );
}