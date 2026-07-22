import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from './store/store'
import AppLayout from './app/AppLayout'
import type { Note, NoteInput } from './features/notes/types'
import { fetchNotes, createNoteApi, updateNoteApi, deleteNoteApi } from './features/notes/api'
import { noteAdded, noteUpdated, noteDeleted, notesLoaded, notePinnedToggled, noteArchivedToggled } from './features/notes/notesSlice'
import NotesLayout from './features/notes/NotesLayout'
import NoteListPage from './features/notes/NoteListPage'
import PinnedNotesPage from './features/notes/PinnedNotesPage'
import ArchivedNotesPage from './features/notes/ArchivedNotesPage'
import NoteDetailPage from './features/notes/NoteDetailPage'

function App() {
  const notes = useSelector((state: RootState) => state.notes.items)
  const searchText = useSelector((state: RootState) => state.filters.searchText)
  const dispatch = useDispatch<AppDispatch>()

  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingNote, setEditingNote] = useState<Note | null>(null)

  useEffect(() => {
    loadNotes()
  }, [])

  const loadNotes = async () => {
    setIsLoading(true)
    setError('')
    try {
      const data = await fetchNotes()
      dispatch(notesLoaded(data))
    } catch (err) {
      setError('Không tải được danh sách note. Kiểm tra kết nối mạng.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreate = async (data: NoteInput) => {
    try {
      const newNote = await createNoteApi(data)
      dispatch(noteAdded(newNote))
      setShowForm(false)
    } catch (err) {
      setError('Tạo note thất bại')
      console.error(err)
    }
  }

  const handleUpdate = async (data: NoteInput) => {
    if (!editingNote) return
    try {
      const updated = await updateNoteApi(editingNote.id, data)
      dispatch(noteUpdated(updated))
      setEditingNote(null)
      setShowForm(false)
    } catch (err) {
      setError('Cập nhật note thất bại')
      console.error(err)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteNoteApi(id)
      dispatch(noteDeleted(id))
    } catch (err) {
      setError('Xoá note thất bại')
      console.error(err)
    }
  }

  const handlePin = (id: string) => {
    dispatch(notePinnedToggled(id))
  }

  const handleArchive = (id: string) => {
    dispatch(noteArchivedToggled(id))
  }

  const handleSelectNote = (id: string) => {
    const note = notes.find((n) => n.id === id)
    if (note) {
      setEditingNote(note)
      setShowForm(true)
    }
  }

  const openCreateForm = () => {
    setEditingNote(null)
    setShowForm(true)
  }

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchText.toLowerCase())
  )

  if (isLoading) return <p>Đang tải...</p>

  return (
    <AppLayout>
      {error && <p className="error-banner">{error}</p>}

      <Routes>
        <Route path="/" element={<Navigate to="/notes" replace />} />
        <Route
          path="/notes"
          element={
            <NotesLayout
              onNewNote={openCreateForm}
              showForm={showForm}
              editingNote={editingNote}
              onSubmit={editingNote ? handleUpdate : handleCreate}
              onCancel={() => setShowForm(false)}
            />
          }
        >
          <Route index element={<NoteListPage notes={filteredNotes} onSelect={handleSelectNote} onPin={handlePin} onDelete={handleDelete} />} />
          <Route path="pinned" element={<PinnedNotesPage notes={filteredNotes} onSelect={handleSelectNote} onPin={handlePin} onDelete={handleDelete} />} />
          <Route path="archived" element={<ArchivedNotesPage notes={filteredNotes} onSelect={handleSelectNote} onPin={handlePin} onDelete={handleDelete} />} />
          <Route
            path=":id"
            element={<NoteDetailPage notes={notes} onPin={handlePin} onArchive={handleArchive} onDelete={handleDelete} />}
          />
        </Route>
      </Routes>
    </AppLayout>
  )
}

export default App