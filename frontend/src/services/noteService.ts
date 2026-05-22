import axios from "axios";
import type { Note } from "../types/note";

const API_URL = "http://localhost:5000/api/notes";

export const getNotes = async (): Promise<Note[]> => {
  const response = await axios.get<Note[]>(API_URL);

  return response.data;
};

export const createNote = async (
  note: Omit<Note, "_id">
): Promise<Note> => {

  const response = await axios.post<Note>(
    API_URL,
    note
  );

  return response.data;
};

export const deleteNote = async (
  id: string
): Promise<void> => {

  await axios.delete(`${API_URL}/${id}`);
};

export const updateNote = async (
  id: string,
  note: Partial<Note>
): Promise<Note> => {

  const response = await axios.put<Note>(
    `${API_URL}/${id}`,
    note
  );

  return response.data;
};