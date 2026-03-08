import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  invoiceNumber: 'INV-001',
  date: new Date().toISOString().split('T')[0],
  dueDate: '',
  sender: {
    name: '',
    email: '',
    address: '',
    phone: '',
  },
  client: {
    name: '',
    email: '',
    address: '',
    phone: '',
  },
  items: [
    { id: 1, description: '', quantity: 1, unitPrice: 0, total: 0 },
  ],
  taxRate: 0,
  discount: 0,
  notes: '',
  subtotal: 0,
  grandTotal: 0,
};

const calculateTotals = (state) => {
  state.subtotal = state.items.reduce((sum, item) => sum + item.total, 0);
  const afterDiscount = state.subtotal - (state.subtotal * state.discount) / 100;
  const taxAmount = (afterDiscount * state.taxRate) / 100;
  state.grandTotal = afterDiscount + taxAmount;
};

const invoiceSlice = createSlice({
  name: 'invoice',
  initialState,
  reducers: {
    setInvoiceNumber: (state, action) => {
      state.invoiceNumber = action.payload;
    },
    setDate: (state, action) => {
      state.date = action.payload;
    },
    setDueDate: (state, action) => {
      state.dueDate = action.payload;
    },
    setSender: (state, action) => {
      state.sender = { ...state.sender, ...action.payload };
    },
    setClient: (state, action) => {
      state.client = { ...state.client, ...action.payload };
    },
    addItem: (state) => {
      const newId = state.items.length > 0
        ? Math.max(...state.items.map((i) => i.id)) + 1
        : 1;
      state.items.push({ id: newId, description: '', quantity: 1, unitPrice: 0, total: 0 });
    },
    updateItem: (state, action) => {
      const { id, field, value } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        item[field] = value;
        item.total = item.quantity * item.unitPrice;
      }
      calculateTotals(state);
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
      calculateTotals(state);
    },
    setTaxRate: (state, action) => {
      state.taxRate = parseFloat(action.payload) || 0;
      calculateTotals(state);
    },
    setDiscount: (state, action) => {
      state.discount = parseFloat(action.payload) || 0;
      calculateTotals(state);
    },
    setNotes: (state, action) => {
      state.notes = action.payload;
    },
    resetInvoice: () => initialState,
  },
});

export const {
  setInvoiceNumber,
  setDate,
  setDueDate,
  setSender,
  setClient,
  addItem,
  updateItem,
  removeItem,
  setTaxRate,
  setDiscount,
  setNotes,
  resetInvoice,
} = invoiceSlice.actions;

export default invoiceSlice.reducer;