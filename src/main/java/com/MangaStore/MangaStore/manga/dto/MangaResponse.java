package com.MangaStore.MangaStore.manga.dto;

import java.math.BigDecimal;

public record MangaResponse(
        Long id,
        String title,
        String genre,
        BigDecimal price,
        String cover
) {
}

