import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Paper, Grid, TextField, Typography, Box, Divider,
} from '@mui/material';
import { setTaxRate, setDiscount, setNotes } from '../redux/invoiceSlice';
import {
  formatCurrency, calcDiscountAmount, calcTaxAmount,
} from '../utils/calculations';

const SummaryRow = ({ label, value, bold, color }) => (
  <Box display="flex" justifyContent="space-between" alignItems="center" py={0.5}>
    <Typography variant="body2" sx={{ color: color || '#555', fontWeight: bold ? 700 : 400 }}>
      {label}
    </Typography>
    <Typography variant="body2" sx={{ fontWeight: bold ? 700 : 400, color: color || '#333' }}>
      {value}
    </Typography>
  </Box>
);

const InvoiceSummary = () => {
  const dispatch = useDispatch();
  const { subtotal, taxRate, discount, notes } = useSelector((state) => state.invoice);

  const discountAmount = calcDiscountAmount(subtotal, discount);
  const afterDiscount = subtotal - discountAmount;
  const taxAmount = calcTaxAmount(afterDiscount, taxRate);
  const grandTotal = afterDiscount + taxAmount;

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 3, mb: 3 }}>
      <Grid container spacing={3}>
        {/* Notes */}
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#1a1a2e', mb: 1.5 }}>
            📝 Notes / Terms
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={5}
            placeholder="Payment terms, thank you notes, bank details..."
            value={notes}
            onChange={(e) => dispatch(setNotes(e.target.value))}
            size="small"
          />
        </Grid>

        {/* Totals */}
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#1a1a2e', mb: 1.5 }}>
            💰 Summary
          </Typography>

          {/* Tax & Discount inputs */}
          <Grid container spacing={2} mb={2}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Discount (%)"
                type="number"
                value={discount}
                onChange={(e) => dispatch(setDiscount(e.target.value))}
                size="small"
                inputProps={{ min: 0, max: 100 }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Tax / GST (%)"
                type="number"
                value={taxRate}
                onChange={(e) => dispatch(setTaxRate(e.target.value))}
                size="small"
                inputProps={{ min: 0, max: 100 }}
              />
            </Grid>
          </Grid>

          {/* Summary rows */}
          <Box sx={{ backgroundColor: '#f9f9f9', borderRadius: 2, p: 2 }}>
            <SummaryRow label="Subtotal" value={formatCurrency(subtotal)} />
            {discount > 0 && (
              <SummaryRow
                label={`Discount (${discount}%)`}
                value={`- ${formatCurrency(discountAmount)}`}
                color="#e94560"
              />
            )}
            {taxRate > 0 && (
              <SummaryRow
                label={`Tax / GST (${taxRate}%)`}
                value={`+ ${formatCurrency(taxAmount)}`}
                color="#2196f3"
              />
            )}
            <Divider sx={{ my: 1 }} />
            <SummaryRow
              label="Grand Total"
              value={formatCurrency(grandTotal)}
              bold
              color="#1a1a2e"
            />
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default InvoiceSummary;