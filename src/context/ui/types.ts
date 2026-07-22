export interface UIState {
    theme: 'light' | 'dark';
    isSidebarOpen: boolean;
}

export type UIAction =
    | { type: 'TOGGLE_THEME' }
    | { type: 'TOGGLE_SIDEBAR' }
    | { type: 'OPEN_SIDEBAR' }
    | { type: 'CLOSE_SIDEBAR' }