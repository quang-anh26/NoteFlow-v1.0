import { useState, useEffect } from 'react'

export function useLocalStorageState<T>(key: string, defaultValue: T) {
    const [value, setValue] = useState<T>(() => {
        const saved = localStorage.getItem(key)
        if (saved) {
            try {
                return JSON.parse(saved) as T
            } catch {
                return defaultValue
            }
        }
        return defaultValue
    })

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value))
    }, [key, value])

    return [value, setValue] as const
}