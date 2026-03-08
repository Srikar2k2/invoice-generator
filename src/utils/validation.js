/**
 * Validate the full invoice before printing/saving
 * Returns { isValid: boolean, errors: object }
 */
export const validateInvoice = (invoice) => {
  const errors = {};

  // Sender validations
  if (!invoice.sender.name.trim()) {
    errors.senderName = 'Sender name is required';
  }
  if (!invoice.sender.email.trim()) {
    errors.senderEmail = 'Sender email is required';
  } else if (!isValidEmail(invoice.sender.email)) {
    errors.senderEmail = 'Invalid email address';
  }

  // Client validations
  if (!invoice.client.name.trim()) {
    errors.clientName = 'Client name is required';
  }
  if (!invoice.client.email.trim()) {
    errors.clientEmail = 'Client email is required';
  } else if (!isValidEmail(invoice.client.email)) {
    errors.clientEmail = 'Invalid email address';
  }

  // Invoice date
  if (!invoice.date) {
    errors.date = 'Invoice date is required';
  }

  // Items validation
  if (invoice.items.length === 0) {
    errors.items = 'At least one item is required';
  } else {
    invoice.items.forEach((item, index) => {
      if (!item.description.trim()) {
        errors[`itemDesc_${index}`] = `Item ${index + 1}: description is required`;
      }
      if (item.quantity <= 0) {
        errors[`itemQty_${index}`] = `Item ${index + 1}: quantity must be > 0`;
      }
      if (item.unitPrice < 0) {
        errors[`itemPrice_${index}`] = `Item ${index + 1}: price cannot be negative`;
      }
    });
  }

  // Tax & Discount range
  if (invoice.taxRate < 0 || invoice.taxRate > 100) {
    errors.taxRate = 'Tax must be between 0 and 100';
  }
  if (invoice.discount < 0 || invoice.discount > 100) {
    errors.discount = 'Discount must be between 0 and 100';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Basic email format check
 */
export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

/**
 * Check if a single item row is filled
 */
export const isItemValid = (item) => {
  return item.description.trim() !== '' && item.quantity > 0 && item.unitPrice >= 0;
};