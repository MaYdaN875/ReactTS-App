export interface User {
    id: number;
    name: string;
    location: string;
    role: string;
}

export const getUser = async (): Promise<User> => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return {
        id: 1,
        name: 'Angel Daniel',
        location: 'Guadalajara, Jalisco',
        role: 'React Developer',
    };
}