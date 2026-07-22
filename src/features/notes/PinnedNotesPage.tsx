import type { Note } from './types'
import NoteList from '../../components/organisms/NoteList'

interface PinnedNotesPageProps {
    notes: Note[];
    onSelect: (id: string) => void;
    onPin: (id: string) => void;
    onDelete: (id: string) => void;
}

function PinnedNotesPage({ notes, onSelect, onPin, onDelete }: PinnedNotesPageProps) {
    const pinnedNotes = notes.filter((note) => note.pinned === true)
    return <NoteList notes={pinnedNotes} onSelect={onSelect} onPin={onPin} onDelete={onDelete} />
}

export default PinnedNotesPage