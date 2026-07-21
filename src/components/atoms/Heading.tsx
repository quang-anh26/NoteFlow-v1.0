import type { ReactNode } from 'react'

interface HeadingProps {
    level?: 1 | 2 | 3;
    children: ReactNode;
}

function Heading({ level = 1, children }: HeadingProps) {
    const Tag = `h${level}` as 'h1' | 'h2' | 'h3'
    return <Tag>{children}</Tag>
}

export default Heading