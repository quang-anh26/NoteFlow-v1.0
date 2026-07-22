import Icon from './Icon'

interface IconButtonProps {
    icon: 'menu' | 'search' | 'grid' | 'list' | 'moon' | 'sun';
    label: string;
    onClick: () => void;
    active?: boolean;
}

function IconButton({ icon, label, onClick, active = false }: IconButtonProps) {
    return (
        <button
            type="button"
            className={`icon-btn ${active ? 'icon-btn--active' : ''}`}
            onClick={onClick}
            aria-label={label}
            title={label}
        >
            <Icon name={icon} size={18} />
        </button>
    )
}

export default IconButton