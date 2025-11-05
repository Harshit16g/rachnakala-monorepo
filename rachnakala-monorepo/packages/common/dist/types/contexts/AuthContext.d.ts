import { ReactNode } from 'react';
import { User } from '../types';
interface AuthContextValue {
    user?: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}
export declare const AuthProvider: ({ children }: {
    children: ReactNode;
}) => import("react/jsx-runtime").JSX.Element;
export declare const useAuthContext: () => AuthContextValue;
export {};
//# sourceMappingURL=AuthContext.d.ts.map