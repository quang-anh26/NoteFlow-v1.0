interface TagProps {
    text: string;
    color?: string;
}

function Tag({ text, color }: TagProps) {
    return (
        <span className="tag" style={{ backgroundColor: color }}>
            {text}
        </span>
    )
}

export default Tag