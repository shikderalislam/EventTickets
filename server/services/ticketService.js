import QRCode from 'qrcode';
import crypto from 'crypto';

export const generateTicketId = () => {
  const prefix = 'AVK';
  const randomId = crypto.randomBytes(4).toString('hex').toUpperCase().slice(0, 8);
  const timestamp = Date.now().toString().slice(-4);
  return `${prefix}-${randomId}-${timestamp}`;
};

export const generateQRCode = async (ticketId) => {
  try {
    const qrCode = await QRCode.toDataURL(ticketId);
    return qrCode;
  } catch (error) {
    console.error('QR Code generation error:', error);
    throw error;
  }
};

export const generatePDF = (ticketData) => {
  // TODO: Implement PDF generation with pdfkit
  // For now, return a placeholder
  return 'https://example.com/ticket.pdf';
};
