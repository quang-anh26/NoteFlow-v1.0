import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from './store/store'
import AppLayout from './app/AppLayout'
import NoteForm from './components/organisms/NoteForm'
import Button from './components/atoms/Button'
import type { Note, NoteInput } from './features/notes/types'
import { fetchNotes, createNoteApi, updateNoteApi, deleteNoteApi } from './features/notes/api'
import { noteAdded, noteUpdated, noteDeleted, notesLoaded } from './features/notes/notesSlice'
import NotesLayout from './features/notes/NotesLayout'
import NoteListPage from './features/notes/NoteListPage'
import PinnedNotesPage from './features/notes/PinnedNotesPage'
import ArchivedNotesPage from './features/notes/ArchivedNotesPage'
import NoteDetailPage from './features/notes/NoteDetailPage'

function App() {
  const notes = useSelector((state: RootState) => state.notes.items)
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

  if (isLoading) return <p>Đang tải...</p>

  return (
    <AppLayout>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!showForm && <Button label="+ Tạo ghi chú" onClick={openCreateForm} />}

      {showForm && (
        <NoteForm
          initialNote={editingNote ?? undefined}
          onSubmit={editingNote ? handleUpdate : handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      <Routes>
        <Route path="/" element={<Navigate to="/notes" replace />} />
        <Route path="/notes" element={<NotesLayout />}>
          <Route index element={<NoteListPage notes={notes} onSelect={handleSelectNote} onDelete={handleDelete} />} />
          <Route path="pinned" element={<PinnedNotesPage notes={notes} onSelect={handleSelectNote} onDelete={handleDelete} />} />
          <Route path="archived" element={<ArchivedNotesPage notes={notes} onSelect={handleSelectNote} onDelete={handleDelete} />} />
          <Route path=":id" element={<NoteDetailPage notes={notes} />} />
        </Route>
      </Routes>
    </AppLayout>
  )
}

export default App