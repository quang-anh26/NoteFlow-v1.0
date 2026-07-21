import { useState } from 'react'
import AppLayout from './app/AppLayout'
import NoteList from './components/organisms/NoteList'
import NoteForm from './components/organisms/NoteForm'
import Button from './components/atoms/Button'
import { mockNotes } from './features/notes/mockNotes'
import type { Note, NoteInput } from './features/notes/types'

function App() {
  const [notes, setNotes] = useState<Note[]>(mockNotes)
  const [showForm, setShowForm] = useState(false)
  const [editingNote, setEditingNote] = useState<Note | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const handleCreate = (data: NoteInput) => {
    const newNote: Note = {
      id: Date.now().toString(),
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      pinned: false,
      archived: false,
    }
    setNotes((prev) => [newNote, ...prev])
    setShowForm(false)
  }

  const handleUpdate = (data: NoteInput) => {
    if (!editingNote) return
    setNotes((prev) =>
      prev.map((n) => (n.id === editingNote.id ? { ...n, ...data, updatedAt: new Date().toISOString() } : n))
    )
    setEditingNote(null)
    setShowForm(false)
  }

  const handleSelectNote = (id: string) => {
    const note = notes.find((n) => n.id === id)
    if (note) {
      setEditingNote(note)
      setShowForm(true)
    }
  }

  const handlePin = (id: string) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)))
  }

  const handleDelete = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }

  const openCreateForm = () => {
    setEditingNote(null)
    setShowForm(true)
  }

  return (
    <AppLayout>
      {!showForm && <Button label="+ Tạo ghi chú" onClick={openCreateForm} />}

      {showForm && (
        <NoteForm
          initialNote={editingNote ?? undefined}
          onSubmit={editingNote ? handleUpdate : handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      <NoteList notes={notes} onSelect={handleSelectNote} onPin={handlePin} onDelete={handleDelete} />
    </AppLayout>
  )
}

export default App