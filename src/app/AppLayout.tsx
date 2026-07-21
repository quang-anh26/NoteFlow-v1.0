import type { ReactNode } from 'react'

interface AppLayoutProps {
    children?: ReactNode
}

function AppLayout({ children }: AppLayoutProps) {
    return (
        <div className="app-layout">
            <header>
                <h1>NoteFlow v1.0</h1>
            </header>
            <main>
                {children}
            </main>
        </div>
    )
}

export default AppLayout