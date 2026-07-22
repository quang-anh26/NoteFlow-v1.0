import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Note } from './types'

interface NotesState {
    items: Note[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}

const initialState: NotesState = {
    items: [],
    status: 'idle',
    error: null,
}

const notesSlice = createSlice({
    name: 'notes',
    initialState,
    reducers: {
        notesLoaded: (state, action: PayloadAction<Note[]>) => {
            state.items = action.payload
        },
        noteAdded: (state, action: PayloadAction<Note>) => {
            state.items.unshift(action.payload)
        },
        noteUpdated: (state, action: PayloadAction<Note>) => {
            const index = state.items.findIndex((n) => n.id === action.payload.id)
            if (index !== -1) {
                state.items[index] = action.payload
            }
        },
        noteDeleted: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((n) => n.id !== action.payload)
        },
        notePinnedToggled: (state, action: PayloadAction<string>) => {
            const note = state.items.find((n) => n.id === action.payload)
            if (note) {
                note.pinned = !note.pinned
            }
        },
        noteArchivedToggled: (state, action: PayloadAction<string>) => {
            const note = state.items.find((n) => n.id === action.payload)
            if (note) {
                note.archived = !note.archived
            }
        },
    },
})

export const { notesLoaded, noteAdded, noteUpdated, noteDeleted, notePinnedToggled, noteArchivedToggled } = notesSlice.actions
export default notesSlice.reducer