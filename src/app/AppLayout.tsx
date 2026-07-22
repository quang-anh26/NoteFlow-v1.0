import type { ReactNode } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useUI } from '../context/ui/useUI'
import type { RootState, AppDispatch } from '../store/store'
import { searchTextChanged } from '../features/filters/filtersSlice'
import Icon from '../components/atoms/Icon'
import IconButton from '../components/atoms/IconButton'
import NotesNav from '../features/notes/NotesNav'

interface AppLayoutProps {
    children?: ReactNode;
}

function AppLayout({ children }: AppLayoutProps) {
    const { state, dispatch: uiDispatch } = useUI()
    const searchText = useSelector((s: RootState) => s.filters.searchText)
    const dispatch = useDispatch<AppDispatch>()

    return (
        <div className={`app-layout theme-${state.theme} ${state.isSidebarOpen ? '' : 'app-layout--sidebar-collapsed'}`}>
            <aside className="sidebar">
                <div className="sidebar__logo">
                    <Icon name="document" size={20} />
                    <span>NoteFlow</span>
                </div>

                <NotesNav />

                <div className="sidebar__footer">NoteFlow v1.0 © 2024</div>
            </aside>

            <div className="app-main">
                <header className="app-header">
                    <IconButton
                        icon="menu"
                        label={state.isSidebarOpen ? 'Đóng sidebar' : 'Mở sidebar'}
                        onClick={() => uiDispatch({ type: 'TOGGLE_SIDEBAR' })}
                    />

                    <div className="search-bar">
                        <Icon name="search" size={16} />
                        <input
                            type="text"
                            placeholder="Search notes..."
                            value={searchText}
                            onChange={(e) => dispatch(searchTextChanged(e.target.value))}
                        />
                    </div>

                    <div className="app-header__actions">
                        <IconButton
                            icon={state.viewMode === 'grid' ? 'list' : 'grid'}
                            label={state.viewMode === 'grid' ? 'Xem dạng danh sách' : 'Xem dạng lưới'}
                            onClick={() => uiDispatch({ type: 'TOGGLE_VIEW_MODE' })}
                        />
                        <IconButton
                            icon={state.theme === 'light' ? 'moon' : 'sun'}
                            label={state.theme === 'light' ? 'Chuyển Dark mode' : 'Chuyển Light mode'}
                            onClick={() => uiDispatch({ type: 'TOGGLE_THEME' })}
                        />
                    </div>
                </header>

                <main className="app-content">{children}</main>
            </div>
        </div>
    )
}

export default AppLayout