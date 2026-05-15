package com.up.api;

import com.up.api.model.ContactRequest;
import com.up.api.service.ContactService;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/contacts")
public class ContactController {
  private final ContactService contactService;

  public ContactController(ContactService contactService) {
    this.contactService = contactService;
  }

  @PostMapping
  public ResponseEntity<Map<String, String>> create(@Valid @RequestBody ContactRequest request) {
    contactService.save(request);
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(Map.of("status", "ok", "message", "Richiesta inviata con successo"));
  }
}
