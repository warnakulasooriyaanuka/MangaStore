package com.MangaStore.MangaStore.manga;

import com.MangaStore.MangaStore.manga.dto.MangaCreateRequest;
import com.MangaStore.MangaStore.manga.dto.MangaResponse;
import com.MangaStore.MangaStore.manga.dto.MangaUpdateRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class MangaService {

    @Autowired
    private final MangaRepository mangaRepository;

    public MangaService(MangaRepository mangaRepository) {
        this.mangaRepository = mangaRepository;
    }

    @Transactional(readOnly = true)
    public List<MangaResponse> list() {
        return mangaRepository.findAll()
                .stream()
                .map(MangaService::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public MangaResponse get(Long id) {
        return toResponse(findOrThrow(id));
    }

    @Transactional
    public MangaResponse create(MangaCreateRequest req) {
        var manga = new Manga(req.title(), req.genre(), req.price(), req.cover());
        return toResponse(mangaRepository.save(manga));
    }

    @Transactional
    public MangaResponse update(Long id, MangaUpdateRequest req) {
        var manga = findOrThrow(id);
        manga.setTitle(req.title());
        manga.setGenre(req.genre());
        manga.setPrice(req.price());
        manga.setCover(req.cover());
        return toResponse(mangaRepository.save(manga));
    }

    @Transactional
    public void delete(Long id) {
        if (!mangaRepository.existsById(id)) {
            throw new MangaNotFoundException(id);
        }
        mangaRepository.deleteById(id);
    }

    private Manga findOrThrow(Long id) {
        return mangaRepository.findById(id).orElseThrow(() -> new MangaNotFoundException(id));
    }

    private static MangaResponse toResponse(Manga manga) {
        return new MangaResponse(manga.getId(), manga.getTitle(), manga.getGenre(), manga.getPrice(), manga.getCover());
    }
}

