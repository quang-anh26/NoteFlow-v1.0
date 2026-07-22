import TextInput from '../atoms/TextInput'
import Button from '../atoms/Button'

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    onSearch: () => void;
}

function SearchBar({ value, onChange, onSearch }: SearchBarProps) {
    return (
        <div className="search-bar">
            <TextInput value={value} onChange={onChange} placeholder="Tìm kiếm ghi chú..." />
            <Button label="Tìm" onClick={() => onSearch()} variant="secondary" />
        </div>
    )
}

export default SearchBar