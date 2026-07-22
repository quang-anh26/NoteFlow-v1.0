import { NavLink } from 'react-router-dom'
import Icon from '../../components/atoms/Icon'

const navItems = [
    { to: '/notes', label: 'All Notes', icon: 'document' as const, end: true },
    { to: '/notes/pinned', label: 'Pinned', icon: 'pin' as const, end: false },
    { to: '/notes/archived', label: 'Archived', icon: 'archive' as const, end: false },
]

function NotesNav() {
    return (
        <nav className="sidebar-nav">
            {navItems.map((item) => (
                <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
                >
                    <Icon name={item.icon} size={18} />
                    <span>{item.label}</span>
                </NavLink>
            ))}
        </nav>
    )
}

export default NotesNav