export interface IUser {
    id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
    password: string;
    avatar ?: string;
    is_active: boolean;
    created_at: string;

}