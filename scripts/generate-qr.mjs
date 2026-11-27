import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import QRCode from 'qrcode';

function getLocalNetworkIp() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return 'localhost';
}

const inputUrl = process.argv[2] || `http://${getLocalNetworkIp()}:5173/`;
const outFile = path.resolve(process.cwd(), process.argv[3] || 'gundamma-website-qr.png');

await QRCode.toFile(outFile, inputUrl, {
  type: 'png',
  width: 900,
  margin: 4,
  errorCorrectionLevel: 'H',
  color: {
    dark: '#071124',
    light: '#F8FBFF',
  },
});

console.log(`Generated QR code for: ${inputUrl}`);
console.log(`Saved to: ${outFile}`);
