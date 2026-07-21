import type { Note } from '../../features/notes/types'
import Heading from '../atoms/Heading'
import Button from '../atoms/Button'
import NoteMeta from '../molecules/NoteMeta'

interface NoteCardProps {
    note: Note;
    onSelect?: (id: string) => void;
    onPin?: (id: string) => void;
    onDelete?: (id: string) => void;
}

function NoteCard({ note, onSelect, onPin, onDelete }: NoteCardProps) {
    return (
        <div className="note-card">
            <Heading level={3}>{note.title}</Heading>
            <p>{note.content}</p>
            <NoteMeta tags={note.tags} createdAt={note.createdAt} pinned={note.pinned} />
            <div className="note-card__actions">
                <Button label="Sửa" variant="secondary" onClick={() => onSelect?.(note.id)} />
                <Button label={note.pinned ? 'Bỏ ghim' : 'Ghim'} variant="secondary" onClick={() => onPin?.(note.id)} />
                <Button label="Xoá" variant="danger" onClick={() => onDelete?.(note.id)} />
            </div>
        </div>
    )
}

export default NoteCard