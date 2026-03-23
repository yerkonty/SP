export function generateOTP(length = 6): string {
  return Math.floor(Math.pow(10, length - 1) + Math.random() * Math.pow(10, length - 1) * 9)
    .toString()
    .padStart(length, '0')
}

export function maskPhone(phone: string): string {
  if (phone.length < 7) return phone
  return phone.replace(/(\+\d{3})(\d{2})\d{3}(\d{4})/, '$1 ($2) $3')
}

export function formatCurrency(amount: number, currency = 'UZS'): string {
  return new Intl.NumberFormat('uz-UZ', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(amount)
}
