import type { ReactNode } from 'react'
import { useUI } from '../context/ui/useUI'
import Button from '../components/atoms/Button'

interface AppLayoutProps {
    children?: ReactNode;
}

function AppLayout({ children }: AppLayoutProps) {
    const { state, dispatch } = useUI()

    return (
        <div className="app-layout" data-theme={state.theme}>
            <header>
                <h1>NoteFlow v1.0</h1>
                <Button
                    label={state.theme === 'light' ? '🌙 Dark' : '☀️ Light'}
                    onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
                    variant="secondary"
                />
            </header>
            <main>{children}</main>
        </div>
    )
}

export default AppLayout