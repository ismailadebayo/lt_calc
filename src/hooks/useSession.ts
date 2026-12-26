import { useEffect, useState } from "react";

type SessionData = {
    isAuthenticated: boolean;
    user: { id: string; email: string, firstName: string, lastName: string } | null;
};

export function useSession() {
    const [session, setSession] = useState<SessionData | null>(null);
    const [sessionLoading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSession = async () => {
            try {
                const response = await fetch("/api/auth/session");
                const data = await response.json();
                setSession(data);
            } catch (error) {
                console.error("Failed to fetch session:", error);
                setSession(null);
            } finally {
                setLoading(false);
            }
        };

        fetchSession();
    }, []);

    const logout = async () => {
        try {
            const res = await fetch("/api/auth/logout", { method: "POST" });
            console.log(res)
            setSession(null);
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return { session, sessionLoading, logout };
}
