import { useParams, Link } from 'react-router-dom'
import type { Note } from './types'

interface NoteDetailPageProps {
    notes: Note[];
}

function NoteDetailPage({ notes }: NoteDetailPageProps) {
    const { id } = useParams()  
    const note = notes.find((n) => n.id === id)   

    if (!note) {
        return (
            <div>
                <p>Không tìm thấy ghi chú.</p>
                <Link to="/notes">← Back to notes</Link>
            </div>
        )
    }

    return (
        <div className="note-detail">
            <Link to="/notes">← Back to notes</Link>   
            <h2>{note.title}</h2>
            <p>{note.content}</p>
            <div>
                {note.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                ))}
            </div>
            <p>Tạo lúc: {new Date(note.createdAt).toLocaleString()}</p>
            <p>Sửa lúc: {new Date(note.updatedAt).toLocaleString()}</p>
        </div>
    )
}

export default NoteDetailPage