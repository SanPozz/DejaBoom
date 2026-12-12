import { createContext, useState, useEffect, useContext, useRef, useCallback } from "react";
import { signInWithPopup, getAdditionalUserInfo} from "firebase/auth";
import { googleProvider } from "../firebase"; 

import { getMe, registerUser } from "../services/auth.service";

import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
} from "firebase/auth";

import { auth } from "../firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [ user, setUser ] = useState(null);
    const [ loading, setLoading ] = useState(true);

    // Id del último pedido de perfil: solo la respuesta más reciente actualiza el estado
    // (evita que un getMe viejo que falló pise uno nuevo que sí funcionó).
    const profileRequestId = useRef(0);

    const refreshUser = useCallback(async () => {
        const requestId = ++profileRequestId.current;
        try {
            const data = await getMe();
            if (requestId === profileRequestId.current) setUser(data);
            return data;
        } catch (error) {
            if (requestId === profileRequestId.current) setUser(null);
            throw error;
        }
    }, []);

    useEffect(() => {

        const cleanup = onAuthStateChanged(auth, async (firebaseUser) => {
            if (!firebaseUser) {
                profileRequestId.current++;
                setUser(null);
                setLoading(false);
                return;
            }

            try {
                await refreshUser();
            } catch (error) {
                console.log("No se pudo obtener el perfil", error)
            } finally {
                setLoading(false);
            }

        });

        return cleanup;

    }, [refreshUser]);

    const hasRole = (allowedRoles) => {
        if (!user || !user.role) {
            console.log(user)
            return false;
        }

        console.log(user.role)

        return allowedRoles.includes(user.role);
    }

    // Espera a tener el perfil del backend antes de resolver, así al navegar
    // a una ruta protegida el `user` ya está cargado.
    const login = async (email, password) => {
        const credential = await signInWithEmailAndPassword(auth, email, password);
        await refreshUser();
        return credential;
    }

    const loginWithGoogle = async () => {
        const credential = await signInWithPopup(auth, googleProvider);
        try {
            await refreshUser();
        } catch (error) {
            if (error.response?.status !== 404) throw error;
            await registerUser({username: credential.user.displayName});
            await refreshUser();
        }
        return credential;
    }

    const register = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const logout = () => {
        return signOut(auth);
    }

    return (
        <AuthContext.Provider value={{ user, loading, hasRole, login, loginWithGoogle, register, logout, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );

}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}

export default AuthContext;