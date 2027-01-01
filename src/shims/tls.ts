// pdf-signature-reader falls back to its bundled root CA list when the
// browser runtime has no Node TLS module. Keep this value undefined so the
// package takes that offline-safe path.
export const rootCertificates: undefined = undefined;
