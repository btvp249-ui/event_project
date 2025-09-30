
import React from 'react';

interface QRCodeProps {
    value: string;
}

// This is a simplified, static representation of a QR code for visual purposes.
// In a real application, a library like 'react-qr-code' would be used to generate a real QR code.
const QRCode: React.FC<QRCodeProps> = ({ value }) => {
  return (
    <svg width="200" height="200" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" className="p-2 bg-white" aria-label={`QR Code for value: ${value}`}>
      <path fill="#000000" d="M0 0h14v14H0z M4 4h6v6H4z M16 0h4v4h-4z M22 0h2v2h-2z M26 0h2v2h-2z M30 0h4v4h-4z M36 0h14v14H36z M40 4h6v6h-6z M0 16h4v4H0z M0 22h2v2H0z M0 26h2v2H0z M0 30h4v4H0z M0 36h14v14H0z M4 40h6v6H4z M16 16h2v2h-2z M18 18h2v2h-2z M16 20h2v2h-2z M20 20h2v2h-2z M22 22h2v2h-2z M24 24h2v2h-2z M26 26h2v2h-2z M28 28h2v2h-2z M30 30h2v2h-2z M36 16h2v2h-2z M38 18h2v2h-2z M36 20h2v2h-2z M40 20h2v2h-2z M42 22h2v2h-2z M44 24h2v2h-2z M46 26h2v2h-2z M48 28h2v2h-2z M40 30h2v2h-2z M16 36h2v2h-2z M18 38h2v2h-2z M16 40h2v2h-2z M20 40h2v2h-2z M22 42h2v2h-2z M24 44h2v2h-2z M26 46h2v2h-2z M28 48h2v2h-2z M30 40h2v2h-2z M36 36h14v14H36z M40 40h6v6h-6z M32 32h2v2h-2z M28 36h2v2h-2z" />
    </svg>
  );
};

export default QRCode;
