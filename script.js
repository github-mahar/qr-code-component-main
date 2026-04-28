// Generate QR image using public QR API and provide hooks for future enhancements
document.addEventListener('DOMContentLoaded', () => {
  const img = document.querySelector('.qr-image');
  if (!img) return;

  const qrData = 'https://portfolio.ezzcode.online/';
  const size = Math.max(200, Math.min(340, img.clientWidth));
  const api = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(qrData)}`;

  img.src = api;
  img.alt = `QR code linking to ${qrData}`;

  // Expose for debugging / future controls
  window.QR_COMPONENT = { img, qrData, api };
  console.log('QR component loaded — QR generated from', qrData);
});
