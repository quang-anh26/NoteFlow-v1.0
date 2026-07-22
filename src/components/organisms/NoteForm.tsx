import { useState } from 'react'
import type { NoteInput, Note } from '../../features/notes/types'
import TextInput from '../atoms/TextInput'
import TextArea from '../atoms/TextArea'
import Button from '../atoms/Button'

interface NoteFormProps {
    initialNote?: Note;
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
            <h3 className="note-form__heading">{initialNote ? 'Edit Note' : 'Create New Note'}</h3>

            <div className="note-form__field">
                <label>Title</label>
                <TextInput value={title} onChange={setTitle} placeholder="Enter note title..." />
            </div>

            <div className="note-form__field">
                <label>Content</label>
                <TextArea value={content} onChange={setContent} placeholder="Write your thoughts here..." rows={6} />
            </div>

            <div className="note-form__field">
                <label>Tags</label>
                <TextInput value={tagsText} onChange={setTagsText} placeholder="work, ideas, todo (comma separated)" />
            </div>

            {error && <p className="note-form__error">{error}</p>}

            <div className="note-form__actions">
                {onCancel && <Button label="Cancel" variant="ghost" onClick={() => onCancel()} />}
                <Button label={initialNote ? 'Update Note' : 'Add Note'} onClick={() => handleSubmit()} />
            </div>
        </div>
    )
}

export default NoteForm