import { type MutationOptions } from "@tanstack/react-query";



//perche si aspetta un solo oggetto
type LoginData = { email__eq : string, password: string };

// tipo ritorno, tipo di errore, tipo di input
export const loginOptions: MutationOptions<unknown,unknown,LoginData> = {
    mutationFn: async ({email__eq, password} : LoginData) => {
        const res = await fetch('http://localhost/api/v0/auth/sign-in', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email__eq, password }),
        });
        if (!res.ok) {
            throw new Error('Error');
        }
        return await res.json();
    }
    }
