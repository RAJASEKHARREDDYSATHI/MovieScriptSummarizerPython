package com.moviesummarizer.web;

import com.moviesummarizer.model.Summary;
import com.moviesummarizer.repo.SummaryRepository;
import com.moviesummarizer.service.NlpService;
import com.moviesummarizer.web.dto.UploadDtos;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class SummaryController {
    private final SummaryRepository summaries;
    private final NlpService nlp;

    public SummaryController(SummaryRepository summaries, NlpService nlp){
        this.summaries = summaries; this.nlp = nlp;
    }

    @PostMapping("/upload-text")
    public ResponseEntity<?> uploadText(@RequestBody UploadDtos.TextUploadRequest req) throws Exception {
        long start = System.currentTimeMillis();
        Map<String,Object> n = nlp.summarize(req.text, req.language);
        Summary s = new Summary();
        s.setTitle(req.title != null ? req.title : "Untitled Script");
        s.setInputExcerpt(req.text.substring(0, Math.min(500, req.text.length())));
        s.setSummaryText((String)n.get("summary"));
        s.setSentiment((String)n.get("sentiment"));
        s.setLanguage(req.language);
        s.setProcessingMs(System.currentTimeMillis() - start);
        s.setCreatedAt(Instant.now());
        s.setUserId(null);
        summaries.save(s);

        UploadDtos.SummaryResponse res = new UploadDtos.SummaryResponse();
        res.id = s.getId();
        res.title = s.getTitle();
        res.summary = s.getSummaryText();
        res.sentiment = s.getSentiment();
        res.language = s.getLanguage();
        res.processingMs = s.getProcessingMs();
        res.characters = (List<String>) n.get("characters");
        return ResponseEntity.ok(res);
    }

    @GetMapping("/history")
    public List<Summary> history(){
        return summaries.findAll();
    }

    @GetMapping("/summary/{id}")
    public ResponseEntity<?> getOne(@PathVariable Long id){
        Optional<Summary> s = summaries.findById(id);
        return s.<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/summary/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id){
        summaries.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
