package com.MangaStore.MangaStore.manga;

public class MangaNotFoundException extends RuntimeException {
    public MangaNotFoundException(Long id) {
        super("Manga not found: " + id);
    }
}

