import type { Note } from '../../features/notes/types'
import Heading from '../atoms/Heading'
import Button from '../atoms/Button'
import NoteMeta from '../molecules/NoteMeta'

interface NoteCardProps {
    note: Note;
    onSelect?: (id: string) => void;
    onPin?: (id: string) => void;
}

function NoteCard({ note, onSelect, onPin }: NoteCardProps) {
    return (
        <div className="note-card" onClick={() => onSelect?.(note.id)}>
            <Heading level={3}>{note.title}</Heading>
            <p>{note.content}</p>
            <NoteMeta tags={note.tags} createdAt={note.createdAt} pinned={note.pinned} />
            <Button
                label={note.pinned ? 'Bỏ ghim' : 'Ghim'}
                variant="secondary"
                onClick={(e?: unknown) => {
                    onPin?.(note.id)
                }}
            />
        </div>
    )
}

export default NoteCard