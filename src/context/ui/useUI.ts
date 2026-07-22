import { useContext } from 'react'
import { UIContext } from './UIContext'

export function useUI() {
    const context = useContext(UIContext)
    if (context === undefined) {
        throw new Error('useUI phải được dùng bên trong UIProvider')
    }
    return context
}