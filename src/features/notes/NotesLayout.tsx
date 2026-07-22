import { Outlet, useLocation } from 'react-router-dom'
import PageHeader from '../../components/molecules/PageHeader'
import NoteForm from '../../components/organisms/NoteForm'
import type { Note, NoteInput } from './types'

interface NotesLayoutProps {
    onNewNote: () => void;
    showForm: boolean;
    editingNote: Note | null;
    onSubmit: (data: NoteInput) => void;
    onCancel: () => void;
}

const titles: Record<string, { title: string; subtitle: string }> = {
    '/notes': { title: 'My Notes', subtitle: 'Manage your ideas and tasks' },
    '/notes/pinned': { title: 'Pinned Notes', subtitle: 'Notes you have pinned for quick access' },
    '/notes/archived': { title: 'Archived Notes', subtitle: 'Notes you have archived' },
}

function NotesLayout({ onNewNote, showForm, editingNote, onSubmit, onCancel }: NotesLayoutProps) {
    const location = useLocation()
    const pageInfo = titles[location.pathname]

    return (
        <div className="notes-page">
            {pageInfo && (
                <PageHeader
                    title={pageInfo.title}
                    subtitle={pageInfo.subtitle}
                    actionLabel="New Note"
                    onAction={onNewNote}
                />
            )}

            {showForm ? (
                <NoteForm initialNote={editingNote ?? undefined} onSubmit={onSubmit} onCancel={onCancel} />
            ) : (
                <Outlet />
            )}
        </div>
    )
}

export default NotesLayout