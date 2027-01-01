import { pki } from "node-forge";

export interface RsaKeyPair {
  publicKeyPem: string;
  privateKeyPem: string;
}

export function validateRsaBits(bits: number): void {
  if (!Number.isInteger(bits) || bits < 512 || bits > 8192 || bits % 8 !== 0) {
    throw new RangeError("Bits must be a multiple of 8 between 512 and 8192");
  }
}

export function generateRsaKeyPair(bits = 2048): Promise<RsaKeyPair> {
  validateRsaBits(bits);
  return new Promise((resolve, reject) => {
    try {
      pki.rsa.generateKeyPair({ bits, workers: 0 }, (error, keyPair) => {
        if (error) {
          reject(error);
          return;
        }
        resolve({
          publicKeyPem: pki.publicKeyToPem(keyPair.publicKey),
          privateKeyPem: pki.privateKeyToPem(keyPair.privateKey)
        });
      });
    } catch (error) {
      reject(error);
    }
  });
}
