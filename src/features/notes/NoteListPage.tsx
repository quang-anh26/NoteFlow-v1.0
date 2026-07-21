import type { Note } from './types'
import NoteList from '../../components/organisms/NoteList'

interface NoteListPageProps {
    notes: Note[];
    onSelect: (id: string) => void;
    onDelete: (id: string) => void;
}

function NoteListPage({ notes, onSelect, onDelete }: NoteListPageProps) {
    return <NoteList notes={notes} onSelect={onSelect} onDelete={onDelete} />
}

export default NoteListPage