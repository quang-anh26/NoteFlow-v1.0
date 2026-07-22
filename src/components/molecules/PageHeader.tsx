import Icon from '../atoms/Icon'

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    actionLabel?: string;
    onAction?: () => void;
}

function PageHeader({ title, subtitle, actionLabel, onAction }: PageHeaderProps) {
    return (
        <div className="page-header">
            <div>
                <h2 className="page-header__title">{title}</h2>
                {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
            </div>
            {actionLabel && onAction && (
                <button className="btn btn--primary" onClick={onAction}>
                    <Icon name="plus" size={16} />
                    {actionLabel}
                </button>
            )}
        </div>
    )
}

export default PageHeader