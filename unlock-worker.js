/* QPDF runs in a dedicated worker so decryption does not freeze the interface. */
importScripts('./vendor/qpdf/qpdf.js');

self.onmessage = async ({ data }) => {
  const messages = [];
  // This WASM build binds console directly instead of honoring printErr.
  console.error = (...parts) => messages.push(parts.join(' '));
  console.log = (...parts) => messages.push(parts.join(' '));
  try {
    const qpdf = await Module({
      locateFile: () => new URL('./vendor/qpdf/qpdf.wasm', self.location.href).href,
      print: () => {},
      printErr: (message) => messages.push(String(message)),
    });
    qpdf.FS.writeFile('/input.pdf', new Uint8Array(data.bytes));
    const code = qpdf.callMain([`--password=${data.password || ''}`, '--decrypt', '/input.pdf', '/output.pdf']);
    if (code !== 0 && code !== 3) throw new Error('QPDF failed');
    const bytes = qpdf.FS.readFile('/output.pdf');
    const output = bytes.slice().buffer;
    self.postMessage({ bytes: output }, [output]);
  } catch (_) {
    self.postMessage({ error: messages.some((line) => /invalid password/i.test(line)) ? 'passwordError' : 'unlockError' });
  } finally {
    self.close();
  }
};
