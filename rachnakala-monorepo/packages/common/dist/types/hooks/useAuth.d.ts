import { User } from '../types';
export declare const useAuth: () => {
    readonly user: User | null;
    readonly loading: boolean;
    readonly login: (email: string, password: string) => Promise<any>;
    readonly logout: () => void;
};
export default useAuth;
//# sourceMappingURL=useAuth.d.ts.map