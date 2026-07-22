import type { UIState, UIAction } from './types'

export const initialUIState: UIState = {
    theme: 'light',
    isSidebarOpen: true,
    viewMode: 'grid',
}

export function uiReducer(state: UIState, action: UIAction): UIState {
    switch (action.type) {
        case 'TOGGLE_THEME':
            return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' }
        case 'TOGGLE_SIDEBAR':
            return { ...state, isSidebarOpen: !state.isSidebarOpen }
        case 'OPEN_SIDEBAR':
            return { ...state, isSidebarOpen: true }
        case 'CLOSE_SIDEBAR':
            return { ...state, isSidebarOpen: false }
        case 'TOGGLE_VIEW_MODE':
            return { ...state, viewMode: state.viewMode === 'grid' ? 'list' : 'grid' }
        default:
            return state
    }
}