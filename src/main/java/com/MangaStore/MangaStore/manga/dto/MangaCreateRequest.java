package com.MangaStore.MangaStore.manga.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record MangaCreateRequest(
        @NotBlank @Size(max = 200) String title,
        @NotBlank @Size(max = 100) String genre,
        @NotNull @DecimalMin("0.00") BigDecimal price,
        @NotBlank @Size(max = 500) String cover
) {
}

