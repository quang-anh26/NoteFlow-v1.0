import { useParams, Link, useNavigate } from 'react-router-dom'
import type { Note } from './types'
import Icon from '../../components/atoms/Icon'

interface NoteDetailPageProps {
    notes: Note[];
    onPin: (id: string) => void;
    onArchive: (id: string) => void;
    onDelete: (id: string) => void;
}

function NoteDetailPage({ notes, onPin, onArchive, onDelete }: NoteDetailPageProps) {
    const { id } = useParams()
    const navigate = useNavigate()
    const note = notes.find((n) => n.id === id)

    if (!note) {
        return (
            <div>
                <p>Không tìm thấy ghi chú.</p>
                <Link to="/notes" className="back-link">
                    <Icon name="arrow-left" size={16} /> Back to notes
                </Link>
            </div>
        )
    }

    const handleDelete = () => {
        onDelete(note.id)
        navigate('/notes')
    }

    return (
        <div className="note-detail-page">
            <Link to="/notes" className="back-link">
                <Icon name="arrow-left" size={16} /> Back
            </Link>

            <div className="note-detail">
                <div className="note-detail__header">
                    <h2>{note.title}</h2>
                    <div className="note-detail__actions">
                        <button className="btn btn--secondary" onClick={() => onPin(note.id)}>
                            <Icon name="pin" size={14} /> {note.pinned ? 'Bỏ ghim' : 'Ghim'}
                        </button>
                        <button className="btn btn--secondary" onClick={() => onArchive(note.id)}>
                            <Icon name="archive" size={14} /> {note.archived ? 'Bỏ lưu trữ' : 'Lưu trữ'}
                        </button>
                        <button className="btn btn--danger" onClick={handleDelete}>
                            <Icon name="trash" size={14} /> Xoá
                        </button>
                    </div>
                </div>

                <div className="note-detail__meta">
                    <span><Icon name="calendar" size={14} /> Created: {new Date(note.createdAt).toLocaleDateString()}</span>
                    <span><Icon name="clock" size={14} /> Updated: {new Date(note.updatedAt).toLocaleDateString()}</span>
                </div>

                <p className="note-detail__content">{note.content}</p>

                <div className="note-detail__tags">
                    {note.tags.map((tag) => (
                        <span key={tag} className="tag">#{tag}</span>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default NoteDetailPage