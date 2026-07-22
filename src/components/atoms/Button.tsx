import type { MouseEvent } from 'react'

interface ButtonProps {
    label: string;
    onClick: (event: MouseEvent<HTMLButtonElement>) => void;
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
}

function Button({ label, onClick, variant = 'primary' }: ButtonProps) {
    return (
        <button className={`btn btn--${variant}`} onClick={onClick}>
            {label}
        </button>
    )
}

export default Button