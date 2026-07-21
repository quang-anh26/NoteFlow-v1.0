import Tag from '../atoms/Tag'

interface NoteMetaProps {
    tags: string[];
    createdAt: string;
    pinned: boolean;
}

function NoteMeta({ tags, createdAt, pinned }: NoteMetaProps) {
    return (
        <div className="note-meta">
            <div className="note-meta__tags">
                {tags.map((tag) => (
                    <Tag key={tag} text={tag} />
                ))}
            </div>
            <span className="note-meta__date">
                {new Date(createdAt).toLocaleDateString()}
            </span>
            {pinned && <span className="note-meta__pinned">📌 Pinned</span>}
        </div>
    )
}

export default NoteMeta