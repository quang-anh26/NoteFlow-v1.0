import { Link } from 'react-router-dom'

function NotesNav() {
    return (
        <nav className="notes-nav">
            <Link to="/notes">All</Link>
            <Link to="/notes/pinned">Pinned</Link>
            <Link to="/notes/archived">Archived</Link>
        </nav>
    )
}

export default NotesNav