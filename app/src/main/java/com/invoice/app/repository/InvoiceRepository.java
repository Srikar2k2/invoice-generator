package com.invoice.app.repository;

import com.invoice.app.entity.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, Long> {

    // Custom query — Spring auto-generates SQL from method name
    Optional<Invoice> findByInvoiceNumber(String invoiceNumber);
    // → SELECT * FROM invoices WHERE invoice_number = ?

    boolean existsByInvoiceNumber(String invoiceNumber);
    // → SELECT COUNT(*) > 0 WHERE invoice_number = ?
}
