package com.example.notes.controller;

import com.example.notes.dto.NoteDto;
import com.example.notes.entity.User;
import com.example.notes.security.CustomUserDetails;
import com.example.notes.service.NoteService;
import com.example.notes.service.UserService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notes")
public class NoteController {

    private final NoteService noteService;
    private final UserService userService;

    public NoteController(NoteService noteService, UserService userService) {
        this.noteService = noteService;
        this.userService = userService;
    }

    // Get all notes for logged-in user
    @GetMapping
    public List<NoteDto> getNotes(@AuthenticationPrincipal CustomUserDetails userDetails) {
        User user = userService.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return noteService.getNotes(user);
    }

    // Add new note
    @PostMapping
    public NoteDto addNote(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestBody NoteDto noteDto
    ) {
        User user = userService.findByEmail(userDetails.getUsername())
                .orElseThrow();

        var note = noteService.addNote(user, noteDto.content());

        return new NoteDto(
                note.getId(),
                note.getContent(),
                note.getCreatedAt().toString(),
                note.getUpdatedAt() != null ? note.getUpdatedAt().toString() : note.getCreatedAt().toString(),
                note.isFavorite()
        );
    }

    // Update note content
    @PutMapping("/{id}")
    public NoteDto updateNote(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id,
            @RequestBody NoteDto noteDto
    ) {
        User user = userService.findByEmail(userDetails.getUsername())
                .orElseThrow();

        var note = noteService.updateNote(user, id, noteDto.content());

        return new NoteDto(
                note.getId(),
                note.getContent(),
                note.getCreatedAt().toString(),
                note.getUpdatedAt() != null ? note.getUpdatedAt().toString() : note.getCreatedAt().toString(),
                note.isFavorite()
        );
    }

    // Toggle favorite
    @PutMapping("/{id}/favorite")
    public NoteDto toggleFavorite(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id
    ) {
        User user = userService.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        var note = noteService.toggleFavorite(user, id);

        return new NoteDto(
                note.getId(),
                note.getContent(),
                note.getCreatedAt().toString(),
                note.getUpdatedAt() != null ? note.getUpdatedAt().toString() : note.getCreatedAt().toString(),
                note.isFavorite()
        );
    }

    // Delete note
    @DeleteMapping("/{id}")
    public void deleteNote(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id
    ) {
        User user = userService.findByEmail(userDetails.getUsername())
                .orElseThrow();

        noteService.deleteNote(user, id);
    }
}
