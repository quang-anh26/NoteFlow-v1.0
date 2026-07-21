import type { Note } from '../../features/notes/types'
import NoteCard from './NoteCard'

interface NoteListProps {
    notes: Note[];
    onSelect?: (id: string) => void;
    onPin?: (id: string) => void;
}

function NoteList({ notes, onSelect, onPin }: NoteListProps) {
    return (
        <div className="note-list">
            {notes.map((note) => (
                <NoteCard key={note.id} note={note} onSelect={onSelect} onPin={onPin} />
            ))}
        </div>
    )
}

export default NoteList