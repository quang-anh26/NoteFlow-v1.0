export interface Note {
    id: string;
    title: string;
    content: string;
    createdAt: string;
    updatedAt: string;
    tags: string[];
    pinned: boolean;
    archived: boolean;
}
export interface NoteInput {
    title: string;
    content: string;
    tags: string[];
}