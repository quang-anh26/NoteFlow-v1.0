import { useUI } from '../../context/ui/useUI'
import Button from '../../components/atoms/Button'
import { Outlet } from 'react-router-dom'
import NotesNav from './NotesNav'

function NotesLayout() {
    const { state, dispatch } = useUI()

    return (
        <div className="notes-layout">
            <Button
                label={state.isSidebarOpen ? 'Đóng sidebar' : 'Mở sidebar'}
                onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
                variant="secondary"
            />
            {state.isSidebarOpen && <NotesNav />}
            <div className="notes-layout__content">
                <Outlet />
            </div>
        </div>
    )
}

export default NotesLayout