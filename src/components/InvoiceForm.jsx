import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Grid, TextField, Typography, Paper, Divider, Box,
} from '@mui/material';
import {
  setSender, setClient, setInvoiceNumber, setDate, setDueDate,
} from '../redux/invoiceSlice';

const SectionTitle = ({ title }) => (
  <Typography
    variant="subtitle1"
    sx={{ fontWeight: 700, color: '#1a1a2e', mb: 1.5, mt: 1 }}
  >
    {title}
  </Typography>
);

const InvoiceForm = () => {
  const dispatch = useDispatch();
  const { sender, client, invoiceNumber, date, dueDate } = useSelector(
    (state) => state.invoice
  );

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 3, mb: 3 }}>
      {/* Invoice Meta */}
      <SectionTitle title="🧾 Invoice Details" />
      <Grid container spacing={2} mb={2}>
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label="Invoice Number"
            value={invoiceNumber}
            onChange={(e) => dispatch(setInvoiceNumber(e.target.value))}
            size="small"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label="Invoice Date"
            type="date"
            value={date}
            onChange={(e) => dispatch(setDate(e.target.value))}
            InputLabelProps={{ shrink: true }}
            size="small"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label="Due Date"
            type="date"
            value={dueDate}
            onChange={(e) => dispatch(setDueDate(e.target.value))}
            InputLabelProps={{ shrink: true }}
            size="small"
          />
        </Grid>
      </Grid>

      <Divider sx={{ my: 2 }} />

      {/* Sender & Client Side by Side */}
      <Grid container spacing={3}>
        {/* Sender Info */}
        <Grid item xs={12} md={6}>
          <SectionTitle title="👤 From (Sender)" />
          <Box display="flex" flexDirection="column" gap={1.5}>
            <TextField
              fullWidth label="Your Name / Company"
              value={sender.name}
              onChange={(e) => dispatch(setSender({ name: e.target.value }))}
              size="small"
            />
            <TextField
              fullWidth label="Email"
              value={sender.email}
              onChange={(e) => dispatch(setSender({ email: e.target.value }))}
              size="small"
            />
            <TextField
              fullWidth label="Phone"
              value={sender.phone}
              onChange={(e) => dispatch(setSender({ phone: e.target.value }))}
              size="small"
            />
            <TextField
              fullWidth label="Address"
              value={sender.address}
              onChange={(e) => dispatch(setSender({ address: e.target.value }))}
              size="small"
              multiline rows={2}
            />
          </Box>
        </Grid>

        {/* Client Info */}
        <Grid item xs={12} md={6}>
          <SectionTitle title="🏢 Bill To (Client)" />
          <Box display="flex" flexDirection="column" gap={1.5}>
            <TextField
              fullWidth label="Client Name / Company"
              value={client.name}
              onChange={(e) => dispatch(setClient({ name: e.target.value }))}
              size="small"
            />
            <TextField
              fullWidth label="Email"
              value={client.email}
              onChange={(e) => dispatch(setClient({ email: e.target.value }))}
              size="small"
            />
            <TextField
              fullWidth label="Phone"
              value={client.phone}
              onChange={(e) => dispatch(setClient({ phone: e.target.value }))}
              size="small"
            />
            <TextField
              fullWidth label="Address"
              value={client.address}
              onChange={(e) => dispatch(setClient({ address: e.target.value }))}
              size="small"
              multiline rows={2}
            />
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default InvoiceForm;