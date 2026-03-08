package com.invoice.app.service;

import com.invoice.app.entity.Invoice;
import com.invoice.app.entity.InvoiceItem;
import com.invoice.app.repository.InvoiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
public class InvoiceService {

    private final InvoiceRepository invoiceRepository;

    @Autowired
    public InvoiceService(InvoiceRepository invoiceRepository) {
        this.invoiceRepository = invoiceRepository;
    }

    public List<Invoice> getAllInvoices() {
        return invoiceRepository.findAll();
    }

    public Optional<Invoice> getInvoiceById(Long id) {
        return invoiceRepository.findById(id);
    }

    @Transactional
    public Invoice saveInvoice(Invoice invoice) {

        // ✅ DEBUG — print what arrived
        System.out.println("=== SAVING INVOICE ===");
        System.out.println("invoiceNumber : " + invoice.getInvoiceNumber());
        System.out.println("senderName    : " + invoice.getSenderName());
        System.out.println("clientName    : " + invoice.getClientName());
        System.out.println("grandTotal    : " + invoice.getGrandTotal());
        System.out.println("items count   : " + (invoice.getItems() != null ? invoice.getItems().size() : 0));

        if (invoice.getItems() != null) {
            for (InvoiceItem item : invoice.getItems()) {
                System.out.println("  item: " + item.getDescription() + " qty:" + item.getQuantity());
                item.setInvoice(invoice);
            }
        }

        Invoice saved = invoiceRepository.save(invoice);
        System.out.println("=== SAVED WITH ID: " + saved.getId() + " ===");
        return saved;
    }

    @Transactional
    public Invoice updateInvoice(Long id, Invoice updated) {
        Invoice existing = invoiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Invoice not found: " + id));

        existing.setInvoiceNumber(updated.getInvoiceNumber());
        existing.setDate(updated.getDate());
        existing.setDueDate(updated.getDueDate());
        existing.setSenderName(updated.getSenderName());
        existing.setSenderEmail(updated.getSenderEmail());
        existing.setSenderPhone(updated.getSenderPhone());
        existing.setSenderAddress(updated.getSenderAddress());
        existing.setClientName(updated.getClientName());
        existing.setClientEmail(updated.getClientEmail());
        existing.setClientPhone(updated.getClientPhone());
        existing.setClientAddress(updated.getClientAddress());
        existing.setTaxRate(updated.getTaxRate());
        existing.setDiscount(updated.getDiscount());
        existing.setSubtotal(updated.getSubtotal());
        existing.setGrandTotal(updated.getGrandTotal());
        existing.setNotes(updated.getNotes());

        existing.getItems().clear();
        if (updated.getItems() != null) {
            for (InvoiceItem item : updated.getItems()) {
                item.setInvoice(existing);
                existing.getItems().add(item);
            }
        }
        return invoiceRepository.save(existing);
    }

    @Transactional
    public void deleteInvoice(Long id) {
        invoiceRepository.deleteById(id);
    }
}

