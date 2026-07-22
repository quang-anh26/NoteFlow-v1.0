import type { Note } from './types'
import NoteList from '../../components/organisms/NoteList'

interface ArchivedNotesPageProps {
    notes: Note[];
    onSelect: (id: string) => void;
    onPin: (id: string) => void;
    onDelete: (id: string) => void;
}

function ArchivedNotesPage({ notes, onSelect, onPin, onDelete }: ArchivedNotesPageProps) {
    const archivedNotes = notes.filter((note) => note.archived === true)
    return <NoteList notes={archivedNotes} onSelect={onSelect} onPin={onPin} onDelete={onDelete} />
}

export default ArchivedNotesPage