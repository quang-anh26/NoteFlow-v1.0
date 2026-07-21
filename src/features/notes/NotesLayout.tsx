import { Outlet } from 'react-router-dom'
import NotesNav from './NotesNav'

function NotesLayout() {
    return (
        <div className="notes-layout">
            <NotesNav />
            <div className="notes-layout__content">
                <Outlet />
            </div>
        </div>
    )
}

export default NotesLayout