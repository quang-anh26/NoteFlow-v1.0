import type { Note } from '../../features/notes/types'
import NoteCard from './NoteCard'
import Icon from '../atoms/Icon'
import { useUI } from '../../context/ui/useUI'

interface NoteListProps {
    notes: Note[];
    onSelect?: (id: string) => void;
    onPin?: (id: string) => void;
    onDelete?: (id: string) => void;
}

function NoteList({ notes, onSelect, onPin, onDelete }: NoteListProps) {
    const { state } = useUI()

    if (notes.length === 0) {
        return (
            <div className="empty-state">
                <Icon name="document" size={40} />
                <h3>No notes found</h3>
                <p>Try creating a new note or adjusting your filters.</p>
            </div>
        )
    }

    return (
        <div className={`note-list note-list--${state.viewMode}`}>
            {notes.map((note) => (
                <NoteCard key={note.id} note={note} onSelect={onSelect} onPin={onPin} onDelete={onDelete} />
            ))}
        </div>
    )
}

export default NoteList