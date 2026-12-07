(() => {
  'use strict';
  const translations = {
    vi: {
      tools: {
        pdfword: ['PDF sang Word', 'Chuyển PDF sang Word', 'Tạo tài liệu Word (.docx) từ file PDF.', 'Chuyển sang Word'],
        wordpdf: ['Word sang PDF', 'Chuyển Word sang PDF', 'Chọn tài liệu Word (.docx) để tạo file PDF.', 'Chuyển sang PDF'],
        unlock: ['Mở khóa PDF', 'Gỡ mật khẩu và giới hạn PDF', 'Lưu bản PDF không mã hóa, cho phép in và sao chép.', 'Mở khóa PDF'],
      },
      dropWord: 'Thả file Word (.docx) vào đây', chooseWord: 'Chọn hoặc kéo thả file Word (.docx)',
      wordTypeError: 'Hãy chọn file .docx. Với file .doc cũ, hãy lưu lại thành .docx trong Word trước.',
      wordMode: 'Cách chuyển đổi', editableMode: 'Văn bản có thể chỉnh sửa', visualMode: 'Giữ hình thức trang (ảnh)',
      pdfWordNote: 'Chế độ văn bản trích chữ có sẵn trong PDF; bảng, cột và hình minh họa không được giữ nguyên. Chế độ ảnh giữ hình thức từng trang nhưng chữ không chỉnh sửa được. Với PDF scan, dùng OCR để lấy văn bản.',
      wordPdfNote: 'Hỗ trợ .docx với văn bản, tiêu đề, danh sách, bảng và ảnh. Tài liệu sẽ được dàn trang lại; phông chữ, ngắt trang và bố cục phức tạp có thể khác Word. Không hỗ trợ .doc hoặc Word có mật khẩu.',
      pageSize: 'Khổ giấy', passwordLabel: 'Mật khẩu PDF', passwordPlaceholder: 'Để trống nếu file mở được không cần mật khẩu',
      unlockNote: 'Nhập mật khẩu mở file nếu có. Nếu chỉ bị hạn chế in hoặc sao chép, có thể để trống. Bản gốc được giữ nguyên; mật khẩu không được lưu hay gửi đi.',
      loadingTools: 'Đang tải công cụ chuyển đổi…', convertingWord: 'Đang đọc tài liệu Word…', generatingPdf: 'Đang dàn trang và tạo PDF…',
      convertingPage: (i, n) => `Đang chuyển trang ${i}/${n}…`, unlockingPdf: 'Đang gỡ mã hóa PDF…',
      conversionDone: (size) => `Đã chuyển đổi · ${size}`, unlockedDone: (size) => `Đã gỡ mật khẩu và hạn chế in/sao chép · ${size}`,
      passwordError: 'PDF cần mật khẩu chính xác để mở. Hãy nhập lại và thử tiếp.', unlockError: 'Không thể mở khóa PDF. Kiểm tra tệp hoặc thử lại với mật khẩu mở file.',
      libraryError: 'Không tải được thư viện. Kiểm tra kết nối Internet rồi thử lại.',
      noPdfText: 'PDF không có văn bản trích xuất được. Hãy chọn chế độ ảnh hoặc dùng công cụ OCR.',
      skippedText: (n) => `${n} trang không có chữ trích xuất được. Dùng chế độ ảnh hoặc OCR cho các trang scan.`,
      emptyWord: 'Tài liệu Word không có nội dung có thể chuyển đổi.', wordError: 'Không đọc được Word. Hãy dùng file .docx hợp lệ và không có mật khẩu.',
      exportWarning: 'Một số nội dung không được hỗ trợ đã bị bỏ qua; hãy đối chiếu kết quả với bản gốc.',
      blankPage: '[Trang không có văn bản trích xuất được]',
    },
    en: {
      tools: {
        pdfword: ['PDF to Word', 'Convert PDF to Word', 'Create a Word document (.docx) from your PDF.', 'Convert to Word'],
        wordpdf: ['Word to PDF', 'Convert Word to PDF', 'Choose a Word document (.docx) to create a PDF.', 'Convert to PDF'],
        unlock: ['Unlock PDF', 'Remove PDF password and restrictions', 'Save an unencrypted PDF that allows printing and copying.', 'Unlock PDF'],
      },
      dropWord: 'Drop a Word file (.docx) here', chooseWord: 'Choose or drop a Word document (.docx)',
      wordTypeError: 'Please choose a .docx file. Save older .doc files as .docx in Word first.',
      wordMode: 'Conversion mode', editableMode: 'Editable text', visualMode: 'Preserve page appearance (images)',
      pdfWordNote: 'Text mode extracts existing PDF text; tables, columns, and illustrations are not preserved. Image mode preserves each page’s appearance but the text is not editable. Use OCR to extract text from scanned PDFs.',
      wordPdfNote: 'Supports .docx text, headings, lists, tables, and images. Content is laid out again; fonts, page breaks, and complex layouts may differ from Word. Older .doc and password-protected Word files are not supported.',
      pageSize: 'Paper size', passwordLabel: 'PDF password', passwordPlaceholder: 'Leave blank if the file opens without a password',
      unlockNote: 'Enter the opening password if required. Leave blank for files with only printing or copying restrictions. Your original stays intact; the password is never stored or transmitted.',
      loadingTools: 'Loading conversion tools…', convertingWord: 'Reading Word document…', generatingPdf: 'Laying out and creating PDF…',
      convertingPage: (i, n) => `Converting page ${i}/${n}…`, unlockingPdf: 'Removing PDF encryption…',
      conversionDone: (size) => `Conversion complete · ${size}`, unlockedDone: (size) => `Removed password and printing/copying restrictions · ${size}`,
      passwordError: 'This PDF requires the correct opening password. Check the password and try again.', unlockError: 'Could not unlock the PDF. Check the file or try its opening password.',
      libraryError: 'Could not load the library. Check your Internet connection and try again.',
      noPdfText: 'This PDF has no extractable text. Choose image mode or use OCR.',
      skippedText: (n) => `${n} pages had no extractable text. Use image mode or OCR for scanned pages.`,
      emptyWord: 'The Word document has no convertible content.', wordError: 'Could not read Word. Choose a valid .docx file without a password.',
      exportWarning: 'Some unsupported content was omitted; compare the result with the original.',
      blankPage: '[Page has no extractable text]',
    },
  };
  const icons = {
    pdfword: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7 4h12l6 6v18H7Z M19 4v6h6 M10 17l2 7 4-6 4 6 2-7"/></svg>',
    wordpdf: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7 4h12l6 6v9 M19 4v6h6 M7 4v24h9 M11 15h7 M11 19h5 M19 24h10 M25 20l4 4-4 4"/></svg>',
    unlock: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="14" width="22" height="15" rx="3"/><path d="M11 14V9a6 6 0 0 1 12 0 M16 20v4"/></svg>',
  };
  const pendingScripts = new Map();
  function loadScript(url, t) {
    if (!pendingScripts.has(url)) {
      pendingScripts.set(url, new Promise((resolve, reject) => {
        const script = document.createElement('script');
        const timer = setTimeout(() => { script.remove(); reject(new Error(t('libraryError'))); }, 60000);
        script.src = url;
        script.onload = () => { clearTimeout(timer); resolve(); };
        script.onerror = () => { clearTimeout(timer); script.remove(); reject(new Error(t('libraryError'))); };
        document.head.append(script);
      }).catch((error) => { pendingScripts.delete(url); throw error; }));
    }
    return pendingScripts.get(url);
  }
  function renderOptions(tool, t) {
    const holder = document.createElement('div');
    if (tool === 'pdfword') {
      holder.innerHTML = `<label class="field-label" for="word-mode">${t('wordMode')}</label><select id="word-mode" class="select-input"><option value="text">${t('editableMode')}</option><option value="images">${t('visualMode')}</option></select><div class="info-note">${t('pdfWordNote')}</div>`;
    } else if (tool === 'wordpdf') {
      holder.innerHTML = `<label class="field-label" for="word-page-size">${t('pageSize')}</label><select id="word-page-size" class="select-input"><option value="A4">A4</option><option value="LETTER">Letter</option></select><div class="info-note">${t('wordPdfNote')}</div>`;
    } else if (tool === 'unlock') {
      holder.innerHTML = `<label class="field-label" for="pdf-password">${t('passwordLabel')}</label><input id="pdf-password" class="range-input" type="password" autocomplete="off" placeholder="${t('passwordPlaceholder')}" /><div class="info-note">${t('unlockNote')}</div>`;
    }
    return holder;
  }
  const escapeXml = (value) => String(value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/[&<>"']/g, (ch) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[ch]));
  const stem = (file) => file.name.replace(/\.(pdf|docx)$/i, '');
  const xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const runText = (text) => `<w:r><w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r>`;

  function textLines(content) {
    const lines = [];
    let line = '', lastY = null;
    for (const item of content.items) {
      if (!('str' in item)) continue;
      const y = item.transform[5];
      if (lastY !== null && Math.abs(y - lastY) > Math.max(2, (item.height || 10) * 0.55) && line.trim()) {
        lines.push(line.trim()); line = '';
      }
      line += item.str + ' ';
      if (item.hasEOL) { if (line.trim()) lines.push(line.trim()); line = ''; }
      lastY = y;
    }
    if (line.trim()) lines.push(line.trim());
    return lines;
  }

  async function pdfToWord({ file, t, progress, options }) {
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
    const zip = new JSZip();
    const paragraphs = [], relations = [];
    let textPages = 0;
    try {
      for (let i = 1; i <= pdf.numPages; i++) {
        progress(t('convertingPage', i, pdf.numPages), 5 + i / pdf.numPages * 85);
        const page = await pdf.getPage(i);
        if (i > 1) paragraphs.push('<w:p><w:r><w:br w:type="page"/></w:r></w:p>');
        if (options.mode === 'images') {
          const base = page.getViewport({ scale: 1 });
          const scale = Math.min(1.5, 2200 / Math.max(base.width, base.height));
          const viewport = page.getViewport({ scale });
          const canvas = document.createElement('canvas');
          canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
          await page.render({ canvasContext: canvas.getContext('2d', { alpha: false }), viewport, background: '#ffffff' }).promise;
          const image = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));
          if (!image) throw new Error(t('canvasCompressError'));
          zip.file(`word/media/page${i}.jpg`, await image.arrayBuffer());
          canvas.width = canvas.height = 0;
          const fit = Math.min(468 / base.width, 612 / base.height);
          const cx = Math.round(base.width * fit * 12700), cy = Math.round(base.height * fit * 12700);
          relations.push(`<Relationship Id="img${i}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/page${i}.jpg"/>`);
          paragraphs.push(`<w:p><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${i}" name="Page ${i}"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${i}" name="page${i}.jpg"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="img${i}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`);
        } else {
          const lines = textLines(await page.getTextContent());
          if (lines.length) textPages++;
          paragraphs.push(...(lines.length ? lines : [t('blankPage')]).map((line) => `<w:p>${runText(line)}</w:p>`));
        }
        page.cleanup();
      }
      if (options.mode !== 'images' && !textPages) throw new Error(t('noPdfText'));
      zip.file('[Content_Types].xml', xml + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="jpg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
      zip.file('_rels/.rels', xml + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="doc" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
      zip.file('word/_rels/document.xml.rels', xml + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${relations.join('')}</Relationships>`);
      zip.file('word/document.xml', xml + `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><w:body>${paragraphs.join('')}<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr></w:body></w:document>`);
      const bytes = await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
      return { blob: new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }), filename: `${stem(file)}.docx`, warning: options.mode !== 'images' && textPages < pdf.numPages ? t('skippedText', pdf.numPages - textPages) : '' };
    } finally { await pdf.destroy(); }
  }

  async function wordToPdf({ file, t, progress, options }) {
    progress(t('loadingTools'), 5);
    await Promise.all([
      loadScript('https://cdn.jsdelivr.net/npm/mammoth@1.13.1/mammoth.browser.min.js', t),
      loadScript('https://cdn.jsdelivr.net/npm/dompurify@3.5.1/dist/purify.min.js', t),
      loadScript('https://cdn.jsdelivr.net/npm/html-to-pdfmake@2.6.0/browser.js', t),
      loadScript('https://cdn.jsdelivr.net/npm/pdfmake@0.3.16/build/pdfmake.min.js', t),
    ]);
    await loadScript('https://cdn.jsdelivr.net/npm/pdfmake@0.3.16/build/vfs_fonts.js', t);
    progress(t('convertingWord'), 35);
    let converted;
    try { converted = await mammoth.convertToHtml({ arrayBuffer: await file.arrayBuffer() }); }
    catch (_) { throw new Error(t('wordError')); }
    // Sanitize document markup and prohibit remote images before any rendering.
    const safe = DOMPurify.sanitize(converted.value, {
      ALLOWED_TAGS: ['p','br','strong','em','b','i','u','s','sup','sub','h1','h2','h3','h4','h5','h6','ul','ol','li','table','thead','tbody','tr','th','td','img','a'],
      ALLOWED_ATTR: ['src','alt','colspan','rowspan'],
      ALLOWED_URI_REGEXP: /^data:image\/(?:png|jpeg);base64,/i,
    });
    const dom = new DOMParser().parseFromString(safe, 'text/html');
    let omittedImages = false;
    dom.querySelectorAll('img').forEach((img) => {
      if (!/^data:image\/(png|jpeg);base64,/i.test(img.getAttribute('src') || '')) { img.remove(); omittedImages = true; }
    });
    if (!dom.body.textContent.trim() && !dom.querySelector('img')) throw new Error(t('emptyWord'));
    progress(t('generatingPdf'), 65);
    const content = htmlToPdfmake(dom.body.innerHTML, { window, tableAutoSize: true, defaultStyles: { img: { fit: [450, 600] } } });
    const blob = await pdfMake.createPdf({
      content, pageSize: options.pageSize === 'LETTER' ? 'LETTER' : 'A4', pageMargins: [48, 48, 48, 48],
      defaultStyle: { font: 'Roboto', fontSize: 11, lineHeight: 1.2 }, info: { title: stem(file), creator: 'PDFToolKit' },
    }).getBlob();
    return { blob, filename: `${stem(file)}.pdf`, warning: converted.messages.length || omittedImages ? t('exportWarning') : '' };
  }

  async function unlockPdf({ file, t, progress, options }) {
    progress(t('unlockingPdf'), 15);
    const bytes = await file.arrayBuffer();
    const result = await new Promise((resolve, reject) => {
      const worker = new Worker(new URL('./unlock-worker.js', document.baseURI));
      const timer = setTimeout(() => { worker.terminate(); reject(new Error(t('unlockError'))); }, 180000);
      worker.onmessage = ({ data }) => {
        clearTimeout(timer); worker.terminate();
        if (data.error) reject(new Error(t(data.error))); else resolve(data.bytes);
      };
      worker.onerror = () => { clearTimeout(timer); worker.terminate(); reject(new Error(t('unlockError'))); };
      worker.postMessage({ bytes, password: options.password }, [bytes]);
    });
    return { blob: new Blob([result], { type: 'application/pdf' }), filename: `${stem(file)}-unlocked.pdf`, unlocked: true };
  }
  window.DocumentTools = { translations, icons, renderOptions, run: (tool, context) => ({ pdfword: pdfToWord, wordpdf: wordToPdf, unlock: unlockPdf })[tool](context) };
})();
