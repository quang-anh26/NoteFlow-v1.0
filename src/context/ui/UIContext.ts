import { createContext } from 'react'
import type { UIState, UIAction } from './types'

export interface UIContextType {
    state: UIState;
    dispatch: React.Dispatch<UIAction>;
}

export const UIContext = createContext<UIContextType | undefined>(undefined)