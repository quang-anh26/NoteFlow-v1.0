interface TextInputProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

function TextInput({ value, onChange, placeholder }: TextInputProps) {
    return (
        <input
            type="text"
            className="text-input"
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
        />
    )
}

export default TextInput