import React, { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container, Box, Button, Stack, Snackbar, Alert, CircularProgress,
} from '@mui/material';
import PrintIcon from '@mui/icons-material/Print';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import SaveIcon from '@mui/icons-material/Save';

import InvoiceForm from '../components/InvoiceForm';
import InvoiceTable from '../components/InvoiceTable';
import InvoiceSummary from '../components/InvoiceSummary';
import InvoicePreview from '../components/InvoicePreview';
import { resetInvoice } from '../redux/invoiceSlice';

const Home = () => {
  const dispatch = useDispatch();
  const invoice = useSelector((state) => state.invoice);
  const printRef = useRef(null);
  const [saving, setSaving] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false, message: '', severity: 'success'
  });

  // ✅ SAVE TO DATABASE
  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {
        invoiceNumber: invoice.invoiceNumber,
        date:          invoice.date       || null,
        dueDate:       invoice.dueDate    || null,
        senderName:    invoice.sender?.name    || '',
        senderEmail:   invoice.sender?.email   || '',
        senderPhone:   invoice.sender?.phone   || '',
        senderAddress: invoice.sender?.address || '',
        clientName:    invoice.client?.name    || '',
        clientEmail:   invoice.client?.email   || '',
        clientPhone:   invoice.client?.phone   || '',
        clientAddress: invoice.client?.address || '',
        taxRate:       invoice.taxRate    || 0,
        discount:      invoice.discount   || 0,
        subtotal:      invoice.subtotal   || 0,
        grandTotal:    invoice.grandTotal || 0,
        notes:         invoice.notes      || '',
        items: invoice.items.map(item => ({
          description: item.description || '',
          quantity:    item.quantity    || 1,
          unitPrice:   item.unitPrice   || 0,
          total:       item.total       || 0,
        })),
      };

      const response = await fetch('http://localhost:8080/api/invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const saved = await response.json();
        setSnackbar({
          open: true,
          message: `Invoice ${saved.invoiceNumber} saved to database! ✅`,
          severity: 'success',
        });
      } else {
        setSnackbar({
          open: true,
          message: `Save failed: ${response.status} — ${response.statusText}`,
          severity: 'error',
        });
      }
    } catch (err) {
      setSnackbar({
        open: true,
        message: 'Cannot connect to backend. Is Spring Boot running on port 8080?',
        severity: 'error',
      });
    } finally {
      setSaving(false);
    }
  };

  // ✅ PRINT / SAVE PDF
  const handlePrint = () => {
    const printContents = printRef.current?.innerHTML;
    if (!printContents) {
      setSnackbar({ open: true, message: 'Nothing to print!', severity: 'error' });
      return;
    }

    const printWindow = window.open('', '_blank', 'width=900,height=650');
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice-${invoice.invoiceNumber}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
              font-family: Georgia, serif;
              color: #222;
              background: white;
              padding: 48px;
            }
            .inv-header {
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
              margin-bottom: 32px;
            }
            .inv-title {
              font-size: 42px;
              font-weight: 900;
              color: #1a1a2e;
              letter-spacing: 4px;
            }
            .inv-number { color: #888; margin-top: 4px; font-size: 15px; }
            .inv-sender { text-align: right; }
            .inv-sender-name {
              color: #e94560;
              font-weight: 700;
              font-size: 20px;
              margin-bottom: 4px;
            }
            .inv-sender p { color: #555; font-size: 14px; margin: 2px 0; }
            .inv-bar {
              height: 5px;
              background: linear-gradient(90deg, #1a1a2e, #e94560);
              border-radius: 4px;
              margin-bottom: 32px;
            }
            .inv-info-row {
              display: flex;
              gap: 24px;
              margin-bottom: 32px;
            }
            .inv-bill-to {
              flex: 1;
              background: #f9f9f9;
              padding: 16px;
              border-radius: 8px;
              border-left: 4px solid #e94560;
            }
            .inv-details {
              flex: 1;
              background: #f9f9f9;
              padding: 16px;
              border-radius: 8px;
              text-align: right;
            }
            .inv-label {
              color: #888;
              font-weight: 700;
              font-size: 12px;
              text-transform: uppercase;
              margin-bottom: 8px;
            }
            .inv-client-name {
              font-weight: 700;
              font-size: 18px;
              margin-bottom: 4px;
            }
            .inv-bill-to p, .inv-details p {
              color: #555;
              font-size: 14px;
              margin: 3px 0;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 24px;
              font-size: 14px;
            }
            thead tr { background-color: #1a1a2e; }
            thead th {
              color: #ffffff;
              font-weight: 700;
              padding: 12px 10px;
              text-align: left;
            }
            tbody tr:nth-child(even) { background-color: #fafafa; }
            tbody tr { border-bottom: 1px solid #eeeeee; }
            tbody td { padding: 10px; }
            .td-num { color: #888; }
            .td-bold { font-weight: 700; }
            .inv-totals-wrap {
              display: flex;
              justify-content: flex-end;
              margin-bottom: 32px;
            }
            .inv-totals {
              min-width: 280px;
              background: #f9f9f9;
              border-radius: 8px;
              padding: 16px;
            }
            .inv-total-row {
              display: flex;
              justify-content: space-between;
              padding: 4px 0;
              font-size: 14px;
            }
            .inv-discount { color: #e94560; }
            .inv-tax { color: #2196f3; }
            .inv-divider {
              border: none;
              border-top: 1px solid #ddd;
              margin: 10px 0;
            }
            .inv-grand {
              display: flex;
              justify-content: space-between;
              align-items: center;
              background: #1a1a2e;
              border-radius: 6px;
              padding: 12px 16px;
            }
            .inv-grand-label { color: #ffffff; font-weight: 800; font-size: 16px; }
            .inv-grand-value { color: #e94560; font-weight: 800; font-size: 16px; }
            .inv-notes {
              border-top: 2px solid #f0f0f0;
              padding-top: 16px;
              margin-top: 8px;
            }
            .inv-notes-title {
              font-weight: 700;
              color: #555;
              margin-bottom: 6px;
              font-size: 14px;
            }
            .inv-notes p { color: #777; font-size: 14px; }
            .inv-footer {
              border-top: 1px solid #eee;
              margin-top: 40px;
              padding-top: 16px;
              text-align: center;
              color: #aaa;
              font-size: 13px;
            }
            @media print { body { padding: 20px; } }
          </style>
        </head>
        <body>
          <div class="inv-header">
            <div>
              <div class="inv-title">INVOICE</div>
              <div class="inv-number"># ${invoice.invoiceNumber}</div>
            </div>
            <div class="inv-sender">
              <div class="inv-sender-name">${invoice.sender?.name || 'Your Company'}</div>
              <p>${invoice.sender?.email || ''}</p>
              <p>${invoice.sender?.phone || ''}</p>
              <p>${invoice.sender?.address || ''}</p>
            </div>
          </div>
          <div class="inv-bar"></div>
          <div class="inv-info-row">
            <div class="inv-bill-to">
              <div class="inv-label">BILL TO</div>
              <div class="inv-client-name">${invoice.client?.name || '—'}</div>
              <p>${invoice.client?.email || ''}</p>
              <p>${invoice.client?.phone || ''}</p>
              <p>${invoice.client?.address || ''}</p>
            </div>
            <div class="inv-details">
              <div class="inv-label">INVOICE DETAILS</div>
              <p><strong>Invoice No:</strong> ${invoice.invoiceNumber}</p>
              <p><strong>Date:</strong> ${invoice.date || '—'}</p>
              ${invoice.dueDate ? `<p><strong>Due Date:</strong> ${invoice.dueDate}</p>` : ''}
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Description</th>
                <th>Qty</th>
                <th>Unit Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${invoice.items?.map((item, i) => `
                <tr>
                  <td class="td-num">${i + 1}</td>
                  <td>${item.description || '—'}</td>
                  <td>${item.quantity}</td>
                  <td>$${parseFloat(item.unitPrice || 0).toFixed(2)}</td>
                  <td class="td-bold">$${parseFloat(item.total || 0).toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div class="inv-totals-wrap">
            <div class="inv-totals">
              <div class="inv-total-row">
                <span style="color:#888">Subtotal</span>
                <span>$${parseFloat(invoice.subtotal || 0).toFixed(2)}</span>
              </div>
              ${invoice.discount > 0 ? `
              <div class="inv-total-row inv-discount">
                <span>Discount (${invoice.discount}%)</span>
                <span>— $${(invoice.subtotal * invoice.discount / 100).toFixed(2)}</span>
              </div>` : ''}
              ${invoice.taxRate > 0 ? `
              <div class="inv-total-row inv-tax">
                <span>Tax (${invoice.taxRate}%)</span>
                <span>+ $${((invoice.subtotal - invoice.subtotal * invoice.discount / 100) * invoice.taxRate / 100).toFixed(2)}</span>
              </div>` : ''}
              <hr class="inv-divider" />
              <div class="inv-grand">
                <span class="inv-grand-label">TOTAL DUE</span>
                <span class="inv-grand-value">$${parseFloat(invoice.grandTotal || 0).toFixed(2)}</span>
              </div>
            </div>
          </div>
          ${invoice.notes ? `
          <div class="inv-notes">
            <div class="inv-notes-title">📝 Notes / Terms</div>
            <p>${invoice.notes}</p>
          </div>` : ''}
          <div class="inv-footer">Thank you for your business! 🙏</div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
      setSnackbar({ open: true, message: 'PDF saved! ✅', severity: 'success' });
    }, 600);
  };

  const handleReset = () => {
    dispatch(resetInvoice());
    setSnackbar({ open: true, message: 'Invoice reset!', severity: 'info' });
  };

  return (
    <Box sx={{ backgroundColor: '#f4f6f9', minHeight: '100vh', pb: 6 }}>
      <Container maxWidth="lg" sx={{ pt: 4 }}>

        <Stack direction="row" justifyContent="flex-end" spacing={2} mb={3}>

          {/* Reset */}
          <Button
            variant="outlined"
            startIcon={<RestartAltIcon />}
            onClick={handleReset}
            sx={{ borderColor: '#888', color: '#555' }}
          >
            Reset
          </Button>

          {/* ✅ NEW — Save to Database */}
          <Button
            variant="contained"
            startIcon={saving ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
            onClick={handleSave}
            disabled={saving}
            sx={{
              backgroundColor: '#1a1a2e',
              '&:hover': { backgroundColor: '#2d2d4e' },
              fontWeight: 700,
            }}
          >
            {saving ? 'Saving...' : 'Save to Database'}
          </Button>

          {/* Print / PDF */}
          <Button
            variant="contained"
            startIcon={<PrintIcon />}
            onClick={handlePrint}
            sx={{
              backgroundColor: '#e94560',
              '&:hover': { backgroundColor: '#c73652' },
              fontWeight: 700,
            }}
          >
            Print / Save PDF
          </Button>

        </Stack>

        <InvoiceForm />
        <InvoiceTable />
        <InvoiceSummary />
        <InvoicePreview ref={printRef} invoice={invoice} />

        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar({ ...snackbar, open: false })}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>

      </Container>
    </Box>
  );
};

export default Home;