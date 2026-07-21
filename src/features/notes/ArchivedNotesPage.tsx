import type { Note } from './types'
import NoteList from '../../components/organisms/NoteList'

interface ArchivedNotesPageProps {
    notes: Note[];
    onSelect: (id: string) => void;
    onDelete: (id: string) => void;
}

function ArchivedNotesPage({ notes, onSelect, onDelete }: ArchivedNotesPageProps) {
    const archivedNotes = notes.filter((note) => note.archived === true)
    return <NoteList notes={archivedNotes} onSelect={onSelect} onDelete={onDelete} />
}

export default ArchivedNotesPage