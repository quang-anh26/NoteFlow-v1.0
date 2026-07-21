import type { Note } from '../../features/notes/types'
import NoteCard from './NoteCard'

interface NoteListProps {
    notes: Note[];
    onSelect?: (id: string) => void;
    onPin?: (id: string) => void;
    onDelete?: (id: string) => void;
}

function NoteList({ notes, onSelect, onPin, onDelete }: NoteListProps) {
    if (notes.length === 0) {
        return <p className="note-list__empty">Chưa có ghi chú nào. Hãy tạo ghi chú đầu tiên!</p>
    }

    return (
        <div className="note-list">
            {notes.map((note) => (
                <NoteCard key={note.id} note={note} onSelect={onSelect} onPin={onPin} onDelete={onDelete} />
            ))}
        </div>
    )
}
export default NoteList