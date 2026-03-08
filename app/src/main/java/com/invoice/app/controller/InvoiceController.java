package com.invoice.app.controller;

import com.invoice.app.entity.Invoice;
import com.invoice.app.service.InvoiceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/invoices")
@CrossOrigin(origins = "http://localhost:3000")
public class InvoiceController {

    private final InvoiceService invoiceService;

    @Autowired
    public InvoiceController(InvoiceService invoiceService) {
        this.invoiceService = invoiceService;
    }

    // GET all invoices
    @GetMapping
    public ResponseEntity<List<Invoice>> getAll() {
        return ResponseEntity.ok(invoiceService.getAllInvoices());
    }

    // GET invoice by ID
    @GetMapping("/{id}")
    public ResponseEntity<Invoice> getById(@PathVariable Long id) {
        return invoiceService.getInvoiceById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST create invoice
    @PostMapping
    public ResponseEntity<Invoice> create(@RequestBody Invoice invoice) {
        System.out.println("=== POST RECEIVED ===");
        System.out.println("invoiceNumber : " + invoice.getInvoiceNumber());
        System.out.println("senderName    : " + invoice.getSenderName());
        System.out.println("clientName    : " + invoice.getClientName());
        System.out.println("grandTotal    : " + invoice.getGrandTotal());
        Invoice saved = invoiceService.saveInvoice(invoice);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // PUT update invoice
    @PutMapping("/{id}")
    public ResponseEntity<Invoice> update(
            @PathVariable Long id,
            @RequestBody Invoice invoice) {
        try {
            return ResponseEntity.ok(
                    invoiceService.updateInvoice(id, invoice));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // DELETE invoice
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        invoiceService.deleteInvoice(id);
        return ResponseEntity.noContent().build();
    }

    // DEBUG endpoint
    @PostMapping("/debug")
    public ResponseEntity<String> debug(@RequestBody Map<String, Object> body) {
        System.out.println("=== RAW JSON RECEIVED ===");
        System.out.println(body.toString());
        return ResponseEntity.ok("Received: " + body.toString());
    }
}