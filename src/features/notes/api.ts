import type { Note, NoteInput } from './types'

const API_URL = 'https://6a5f4e35b1933e9d25fc15b5.mockapi.io/notes'

export async function fetchNotes(): Promise<Note[]> {
    const res = await fetch(API_URL)
    if (!res.ok) throw new Error('Không tải được danh sách note')
    return res.json()
}

export async function createNoteApi(data: NoteInput): Promise<Note> {
    const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            ...data,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            pinned: false,
            archived: false,
        }),
    })
    if (!res.ok) throw new Error('Tạo note thất bại')
    return res.json()
}

export async function updateNoteApi(id: string, data: NoteInput): Promise<Note> {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            ...data,
            updatedAt: new Date().toISOString(),
        }),
    })
    if (!res.ok) throw new Error('Cập nhật note thất bại')
    return res.json()
}

export async function deleteNoteApi(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Xoá note thất bại')
}