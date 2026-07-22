import { useNavigate } from 'react-router-dom'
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
    const navigate = useNavigate()

    const handleCardClick = () => {
        navigate(`/notes/${note.id}`)
    }

    return (
        <div
            className={`note-card ${note.pinned ? 'note-card--pinned' : ''}`}
            onClick={handleCardClick}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    handleCardClick()
                }
            }}
        >
            <Heading level={3}>{note.title}</Heading>
            <p>{note.content}</p>
            <NoteMeta tags={note.tags} createdAt={note.createdAt} pinned={note.pinned} />
            <div className="note-card__actions">
                <Button
                    label="Sửa"
                    variant="secondary"
                    onClick={(event) => {
                        event.stopPropagation()
                        onSelect?.(note.id)
                    }}
                />
                <Button
                    label={note.pinned ? 'Bỏ ghim' : 'Ghim'}
                    variant="secondary"
                    onClick={(event) => {
                        event.stopPropagation()
                        onPin?.(note.id)
                    }}
                />
                <Button
                    label="Xoá"
                    variant="danger"
                    onClick={(event) => {
                        event.stopPropagation()
                        onDelete?.(note.id)
                    }}
                />
            </div>
        </div>
    )
}

export default NoteCard