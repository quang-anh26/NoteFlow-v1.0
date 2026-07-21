import { useState } from 'react'
import type { NoteInput, Note } from '../../features/notes/types'
import TextInput from '../atoms/TextInput'
import Button from '../atoms/Button'

interface NoteFormProps {
    initialNote?: Note;                    // nếu có → đang Edit, nếu không → đang Create
    onSubmit: (data: NoteInput) => void;
    onCancel?: () => void;
}

function NoteForm({ initialNote, onSubmit, onCancel }: NoteFormProps) {
    const [title, setTitle] = useState(initialNote?.title ?? '')
    const [content, setContent] = useState(initialNote?.content ?? '')
    const [tagsText, setTagsText] = useState(initialNote?.tags.join(', ') ?? '')
    const [error, setError] = useState('')

    const handleSubmit = () => {
        if (title.trim() === '') {
            setError('Tiêu đề không được để trống')
            return
        }
        setError('')

        const tags = tagsText
            .split(',')
            .map((t) => t.trim())
            .filter((t) => t !== '')

        onSubmit({ title, content, tags })
    }

    return (
        <div className="note-form">
            <TextInput value={title} onChange={setTitle} placeholder="Tiêu đề" />
            <TextInput value={content} onChange={setContent} placeholder="Nội dung" />
            <TextInput value={tagsText} onChange={setTagsText} placeholder="Tags (cách nhau bằng dấu phẩy)" />
            {error && <p className="note-form__error">{error}</p>}
            <div className="note-form__actions">
                <Button label={initialNote ? 'Cập nhật' : 'Tạo mới'} onClick={handleSubmit} />
                {onCancel && <Button label="Huỷ" variant="secondary" onClick={onCancel} />}
            </div>
        </div>
    )
}

export default NoteForm