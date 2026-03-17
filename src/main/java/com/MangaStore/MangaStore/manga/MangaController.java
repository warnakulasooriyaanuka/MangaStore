package com.MangaStore.MangaStore.manga;

import com.MangaStore.MangaStore.manga.dto.MangaCreateRequest;
import com.MangaStore.MangaStore.manga.dto.MangaResponse;
import com.MangaStore.MangaStore.manga.dto.MangaUpdateRequest;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mangas")
@CrossOrigin("*")
public class MangaController {

    @Autowired
    private final MangaService mangaService;

    public MangaController(MangaService mangaService) {
        this.mangaService = mangaService;
    }

    @GetMapping
    public List<MangaResponse> list() {
        return mangaService.list();
    }

    @GetMapping("/{id}")
    public MangaResponse get(@PathVariable Long id) {
        return mangaService.get(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MangaResponse create(@Valid @RequestBody MangaCreateRequest req) {
        return mangaService.create(req);
    }

    @PutMapping("/{id}")
    public MangaResponse update(@PathVariable Long id, @Valid @RequestBody MangaUpdateRequest req) {
        return mangaService.update(id, req);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        mangaService.delete(id);
    }
}