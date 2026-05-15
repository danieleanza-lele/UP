package com.up.api.service;

import com.up.api.model.ContactRequest;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ContactService {
  private final List<ContactEntry> entries = new ArrayList<>();

  public void save(ContactRequest request) {
    entries.add(new ContactEntry(request, Instant.now()));
  }

  public List<ContactEntry> list() {
    return Collections.unmodifiableList(entries);
  }

  public record ContactEntry(ContactRequest request, Instant createdAt) {}
}
