/**
 * Format a number as currency string
 * @param {number} amount
 * @param {string} currency - e.g. 'USD', 'INR'
 */
export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
};

/**
 * Calculate line item total
 * @param {number} quantity
 * @param {number} unitPrice
 */
export const calcItemTotal = (quantity, unitPrice) => {
  return parseFloat((quantity * unitPrice).toFixed(2));
};

/**
 * Calculate subtotal from items array
 * @param {Array} items
 */
export const calcSubtotal = (items) => {
  return parseFloat(items.reduce((sum, item) => sum + item.total, 0).toFixed(2));
};

/**
 * Calculate discount amount
 * @param {number} subtotal
 * @param {number} discountPercent
 */
export const calcDiscountAmount = (subtotal, discountPercent) => {
  return parseFloat(((subtotal * discountPercent) / 100).toFixed(2));
};

/**
 * Calculate tax amount
 * @param {number} amountAfterDiscount
 * @param {number} taxPercent
 */
export const calcTaxAmount = (amountAfterDiscount, taxPercent) => {
  return parseFloat(((amountAfterDiscount * taxPercent) / 100).toFixed(2));
};

/**
 * Calculate grand total
 * @param {number} subtotal
 * @param {number} discountPercent
 * @param {number} taxPercent
 */
export const calcGrandTotal = (subtotal, discountPercent, taxPercent) => {
  const afterDiscount = subtotal - calcDiscountAmount(subtotal, discountPercent);
  const tax = calcTaxAmount(afterDiscount, taxPercent);
  return parseFloat((afterDiscount + tax).toFixed(2));
};

/**
 * Generate a new invoice number
 * @param {number} count - current invoice count
 */
export const generateInvoiceNumber = (count = 1) => {
  const padded = String(count).padStart(3, '0');
  return `INV-${padded}`;
};