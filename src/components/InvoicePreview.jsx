import React, { forwardRef } from 'react';
import { useSelector } from 'react-redux';
import {
  Box, Typography, Grid, Divider, Table, TableBody,
  TableCell, TableHead, TableRow,
} from '@mui/material';
import {
  formatCurrency, calcDiscountAmount, calcTaxAmount,
} from '../utils/calculations';

const InvoicePreview = forwardRef((props, ref) => {
  const { invoiceNumber, date, dueDate, sender, client, items, taxRate, discount, subtotal, notes } =
    useSelector((state) => state.invoice);

  const discountAmount = calcDiscountAmount(subtotal, discount);
  const afterDiscount = subtotal - discountAmount;
  const taxAmount = calcTaxAmount(afterDiscount, taxRate);
  const grandTotal = afterDiscount + taxAmount;

  return (
    <Box
      ref={ref}
      sx={{
        p: 5,
        backgroundColor: '#fff',
        minHeight: '297mm',
        fontFamily: 'Georgia, serif',
        color: '#222',
        maxWidth: '210mm',
        margin: '0 auto',
      }}
    >
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={4}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1a1a2e', letterSpacing: 2 }}>
            INVOICE
          </Typography>
          <Typography variant="body2" sx={{ color: '#888', mt: 0.5 }}>
            #{invoiceNumber}
          </Typography>
        </Box>
        <Box textAlign="right">
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#e94560' }}>
            {sender.name || 'Your Company'}
          </Typography>
          <Typography variant="body2" sx={{ color: '#555' }}>{sender.email}</Typography>
          <Typography variant="body2" sx={{ color: '#555' }}>{sender.phone}</Typography>
          <Typography variant="body2" sx={{ color: '#555' }}>{sender.address}</Typography>
        </Box>
      </Box>

      {/* Accent bar */}
      <Box sx={{ height: 4, backgroundColor: '#1a1a2e', borderRadius: 2, mb: 3 }} />

      {/* Dates & Client */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={6}>
          <Typography variant="body2" sx={{ color: '#888', fontWeight: 600, mb: 0.5 }}>
            BILL TO
          </Typography>
          <Typography variant="body1" sx={{ fontWeight: 700 }}>{client.name || '—'}</Typography>
          <Typography variant="body2" sx={{ color: '#555' }}>{client.email}</Typography>
          <Typography variant="body2" sx={{ color: '#555' }}>{client.phone}</Typography>
          <Typography variant="body2" sx={{ color: '#555' }}>{client.address}</Typography>
        </Grid>
        <Grid item xs={6} textAlign="right">
          <Typography variant="body2" sx={{ color: '#888' }}>
            <strong>Date:</strong> {date || '—'}
          </Typography>
          {dueDate && (
            <Typography variant="body2" sx={{ color: '#888' }}>
              <strong>Due Date:</strong> {dueDate}
            </Typography>
          )}
        </Grid>
      </Grid>

      {/* Items Table */}
      <Table size="small" sx={{ mb: 3 }}>
        <TableHead>
          <TableRow sx={{ backgroundColor: '#1a1a2e' }}>
            {['#', 'Description', 'Qty', 'Unit Price', 'Total'].map((h) => (
              <TableCell key={h} sx={{ color: '#fff', fontWeight: 700 }}>{h}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {items.map((item, index) => (
            <TableRow key={item.id} sx={{ backgroundColor: index % 2 === 0 ? '#fafafa' : '#fff' }}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{item.description || '—'}</TableCell>
              <TableCell>{item.quantity}</TableCell>
              <TableCell>{formatCurrency(item.unitPrice)}</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>{formatCurrency(item.total)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Totals */}
      <Box display="flex" justifyContent="flex-end" mb={4}>
        <Box sx={{ minWidth: 260 }}>
          <Box display="flex" justifyContent="space-between" py={0.5}>
            <Typography variant="body2" color="text.secondary">Subtotal</Typography>
            <Typography variant="body2">{formatCurrency(subtotal)}</Typography>
          </Box>
          {discount > 0 && (
            <Box display="flex" justifyContent="space-between" py={0.5}>
              <Typography variant="body2" color="error">Discount ({discount}%)</Typography>
              <Typography variant="body2" color="error">- {formatCurrency(discountAmount)}</Typography>
            </Box>
          )}
          {taxRate > 0 && (
            <Box display="flex" justifyContent="space-between" py={0.5}>
              <Typography variant="body2" color="primary">Tax ({taxRate}%)</Typography>
              <Typography variant="body2" color="primary">+ {formatCurrency(taxAmount)}</Typography>
            </Box>
          )}
          <Divider sx={{ my: 1 }} />
          <Box
            display="flex"
            justifyContent="space-between"
            py={1}
            px={1.5}
            sx={{ backgroundColor: '#1a1a2e', borderRadius: 1 }}
          >
            <Typography variant="body1" sx={{ color: '#fff', fontWeight: 700 }}>TOTAL</Typography>
            <Typography variant="body1" sx={{ color: '#e94560', fontWeight: 700 }}>
              {formatCurrency(grandTotal)}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Notes */}
      {notes && (
        <Box sx={{ borderTop: '1px solid #eee', pt: 2 }}>
          <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5, color: '#555' }}>
            Notes / Terms
          </Typography>
          <Typography variant="body2" sx={{ color: '#777', whiteSpace: 'pre-line' }}>
            {notes}
          </Typography>
        </Box>
      )}

      {/* Footer */}
      <Box mt={5} textAlign="center">
        <Typography variant="caption" sx={{ color: '#ccc' }}>
          Thank you for your business!
        </Typography>
      </Box>
    </Box>
  );
});

InvoicePreview.displayName = 'InvoicePreview';
export default InvoicePreview;