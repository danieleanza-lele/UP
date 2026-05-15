package com.up.api;

import com.up.api.model.QuoteRequest;
import com.up.api.service.QuoteService;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/quotes")
public class QuoteController {
  private final QuoteService quoteService;

  public QuoteController(QuoteService quoteService) {
    this.quoteService = quoteService;
  }

  @PostMapping
  public ResponseEntity<Map<String, String>> create(@Valid @RequestBody QuoteRequest request) {
    quoteService.save(request);
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(Map.of("status", "ok", "message", "Preventivo inviato con successo"));
  }
}
