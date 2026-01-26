/**
 * Formats a number or string into a localized Rupiah currency string.
 * Example: 1500000 -> "Rp 1.500.000"
 */
export const formatRupiah = (amount: number | string | null | undefined): string => {
    if (amount === null || amount === undefined) return 'Rp 0';

    // Handle string inputs (including those with .00 decimals from DB)
    const numericValue = typeof amount === 'string' ? parseFloat(amount) : amount;

    if (isNaN(numericValue)) return 'Rp 0';

    // Return formatted string with id-ID locale
    return `Rp ${Math.floor(numericValue).toLocaleString('id-ID')}`;
};
