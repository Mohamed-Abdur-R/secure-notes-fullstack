package com.example.notes.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public record NoteDto(
        Long id,
        String content,
        @JsonProperty("createdAt") String createdAt,
        @JsonProperty("updatedAt") String updatedAt,
        boolean favorite
) {}
