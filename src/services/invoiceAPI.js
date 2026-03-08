const BASE_URL = 'http://localhost:8080/api/invoices';

// Fetch all invoices
export const fetchAllInvoices = async () => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('Failed to fetch invoices');
  return res.json();
};

// Fetch single invoice by ID
export const fetchInvoiceById = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error('Invoice not found');
  return res.json();
};

// Save new invoice
export const saveInvoice = async (invoiceData) => {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(invoiceData),
  });
  if (!res.ok) throw new Error('Failed to save invoice');
  return res.json();
};

// Update existing invoice
export const updateInvoice = async (id, invoiceData) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(invoiceData),
  });
  if (!res.ok) throw new Error('Failed to update invoice');
  return res.json();
};

// Delete invoice
export const deleteInvoice = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete invoice');
};