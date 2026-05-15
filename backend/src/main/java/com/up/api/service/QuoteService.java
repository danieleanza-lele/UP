package com.up.api.service;

import com.up.api.model.QuoteRequest;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class QuoteService {
  private final List<QuoteEntry> entries = new ArrayList<>();

  public void save(QuoteRequest request) {
    entries.add(new QuoteEntry(request, Instant.now()));
  }

  public List<QuoteEntry> list() {
    return Collections.unmodifiableList(entries);
  }

  public record QuoteEntry(QuoteRequest request, Instant createdAt) {}
}
