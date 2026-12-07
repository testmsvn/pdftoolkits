# PDFToolKit

A static web app in Vietnamese and English for extracting pages, merging PDFs, compressing PDFs, deleting pages, converting PDF to EPUB, and OCR. Files are processed in the browser; no server or build step is required.

## Run on GitHub Pages

1. Push the files in this folder to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Open the Pages URL provided by GitHub.

PDF.js, pdf-lib, JSZip, and Tesseract.js load from CDNs, so an Internet connection is needed to open the app and run OCR for the first time. PDF content is still read and processed in the browser; OCR downloads language data to the device when used.

## Feature notes

- **Extract / delete pages:** enter page numbers or ranges (for example, `1, 3-5`) or select pages in the preview.
- **Merge PDFs:** add two or more files and reorder them with the arrows.
- **Compress PDF:** rebuilds pages as JPEG images. This can reduce file size, but text in the output can no longer be selected or copied.
- **PDF to EPUB:** extracts text into a reflowable book. The original PDF layout and illustrations are not preserved.
- **OCR:** exports searchable, editable UTF-8 `.txt` text. Choose the recognition language that matches the document.

Each file is limited to 100 MB to avoid using too much browser memory.
