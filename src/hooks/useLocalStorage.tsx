import { useEffect, useState } from "react";

export default function useLocalStorage(keyName : string, initialValue: string | null): [string | null, (value: string | null) => void] {
    const [name, setName] = useState(() => {
        if (typeof window === "undefined") return initialValue;
        
        try {
            const localStorageValue = localStorage.getItem(keyName);
            return localStorageValue ? localStorageValue : initialValue;
        } catch {
            return initialValue;
        }
    });

    useEffect(() => {
        if (typeof window !== "undefined") {
            if (name !== null) {
                localStorage.setItem(keyName, name);
            }
        }
    }, [keyName, name]);

    return [name, setName];
}