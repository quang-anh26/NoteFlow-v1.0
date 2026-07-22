interface TextAreaProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    rows?: number;
}

function TextArea({ value, onChange, placeholder, rows = 5 }: TextAreaProps) {
    return (
        <textarea
            className="text-area"
            value={value}
            placeholder={placeholder}
            rows={rows}
            onChange={(e) => onChange(e.target.value)}
        />
    )
}

export default TextArea