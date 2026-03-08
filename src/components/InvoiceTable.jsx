import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TextField, IconButton, Button,
  Typography, Box,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { addItem, updateItem, removeItem } from '../redux/invoiceSlice';
import { formatCurrency } from '../utils/calculations';

const InvoiceTable = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.invoice.items);

  const handleChange = (id, field, value) => {
    const parsed = field === 'quantity' || field === 'unitPrice'
      ? parseFloat(value) || 0
      : value;
    dispatch(updateItem({ id, field, value: parsed }));
  };

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 3, mb: 3 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#1a1a2e', mb: 2 }}>
        📦 Line Items
      </Typography>

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: '#1a1a2e' }}>
              {['#', 'Description', 'Qty', 'Unit Price', 'Total', 'Action'].map((h) => (
                <TableCell
                  key={h}
                  sx={{ color: '#fff', fontWeight: 700, whiteSpace: 'nowrap' }}
                >
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item, index) => (
              <TableRow key={item.id} hover>
                <TableCell sx={{ color: '#888', width: 30 }}>{index + 1}</TableCell>
                <TableCell>
                  <TextField
                    fullWidth
                    placeholder="Item description"
                    value={item.description}
                    onChange={(e) => handleChange(item.id, 'description', e.target.value)}
                    variant="standard"
                    size="small"
                  />
                </TableCell>
                <TableCell sx={{ width: 80 }}>
                  <TextField
                    type="number"
                    value={item.quantity}
                    onChange={(e) => handleChange(item.id, 'quantity', e.target.value)}
                    variant="standard"
                    size="small"
                    inputProps={{ min: 1, style: { textAlign: 'center' } }}
                  />
                </TableCell>
                <TableCell sx={{ width: 120 }}>
                  <TextField
                    type="number"
                    value={item.unitPrice}
                    onChange={(e) => handleChange(item.id, 'unitPrice', e.target.value)}
                    variant="standard"
                    size="small"
                    inputProps={{ min: 0, step: 0.01, style: { textAlign: 'right' } }}
                  />
                </TableCell>
                <TableCell sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {formatCurrency(item.total)}
                </TableCell>
                <TableCell>
                  <IconButton
                    onClick={() => dispatch(removeItem(item.id))}
                    color="error"
                    size="small"
                    disabled={items.length === 1}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box mt={2}>
        <Button
          startIcon={<AddCircleOutlineIcon />}
          onClick={() => dispatch(addItem())}
          variant="outlined"
          size="small"
          sx={{
            borderColor: '#e94560',
            color: '#e94560',
            '&:hover': { backgroundColor: '#ffeef1', borderColor: '#e94560' },
          }}
        >
          Add Item
        </Button>
      </Box>
    </Paper>
  );
};

export default InvoiceTable;