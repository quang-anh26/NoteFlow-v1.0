import { useReducer, useEffect, type ReactNode } from 'react'
import { UIContext } from './UIContext'
import { uiReducer, initialUIState } from './uiReducer'
import { useLocalStorageState } from '../../hooks/useLocalStorageState'

interface UIProviderProps {
    children: ReactNode;
}

function UIProvider({ children }: UIProviderProps) {
    const [savedTheme, setSavedTheme] = useLocalStorageState<'light' | 'dark'>('noteFlow-theme', 'light')
    const [state, dispatch] = useReducer(uiReducer, { ...initialUIState, theme: savedTheme })

    // Mỗi khi theme trong reducer đổi, đồng bộ lại vào localStorage
    useEffect(() => {
        setSavedTheme(state.theme)
    }, [state.theme])

    return (
        <UIContext.Provider value={{ state, dispatch }}>
            {children}
        </UIContext.Provider>
    )
}

export default UIProvider