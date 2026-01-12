package com.example.notes.service;

import com.example.notes.dto.NoteDto;
import com.example.notes.entity.Note;
import com.example.notes.entity.User;
import com.example.notes.repository.NoteRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NoteService {

    private final NoteRepository noteRepository;

    public NoteService(NoteRepository noteRepository) {
        this.noteRepository = noteRepository;
    }

    // Toggle favorite
    public Note toggleFavorite(User user, Long noteId) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        if (!note.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You cannot edit this note");
        }

        note.setFavorite(!note.isFavorite());
        return noteRepository.saveAndFlush(note);
    }


    // Get notes
    public List<NoteDto> getNotes(User user) {
        return noteRepository.findByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(n -> new NoteDto(
                        n.getId(),
                        n.getContent(),
                        n.getCreatedAt().toString(),
                        n.getUpdatedAt() != null
                                ? n.getUpdatedAt().toString()
                                : n.getCreatedAt().toString(),
                        n.isFavorite()
                ))
                .toList();
    }


    // Add note
    public Note addNote(User user, String content) {
        Note note = new Note();
        note.setContent(content);
        note.setUser(user);
        return noteRepository.saveAndFlush(note);
    }

    // Update note
    public Note updateNote(User user, Long noteId, String content) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        if (!note.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You cannot edit this note");
        }

        note.setContent(content);
        return noteRepository.saveAndFlush(note);
    }

    // Delete note
    public void deleteNote(User user, Long noteId) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        if (!note.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You cannot delete this note");
        }

        noteRepository.delete(note);
    }
}
