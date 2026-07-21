import { useState } from 'react'
import AppLayout from './app/AppLayout'
import NoteList from './components/organisms/NoteList'
import SearchBar from './components/molecules/SearchBar'
import { mockNotes } from './features/notes/mockNotes'

function App() {
  const [search, setSearch] = useState('')

  const filteredNotes = mockNotes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  )

  const handleSelect = (id: string) => {
    console.log('Selected note:', id)
  }

  const handlePin = (id: string) => {
    console.log('Toggled pin:', id)
  }

  return (
    <AppLayout>
      <SearchBar value={search} onChange={setSearch} onSearch={() => { }} />
      <NoteList notes={filteredNotes} onSelect={handleSelect} onPin={handlePin} />
    </AppLayout>
  )
}

export default App