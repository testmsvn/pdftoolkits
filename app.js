(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const elements = {
    nav: document.querySelectorAll(".nav-item"), toolNumber: $("tool-number"), toolTitle: $("tool-title"),
    toolDescription: $("tool-description"), dropzone: $("dropzone"), fileInput: $("file-input"),
    browse: $("browse-button"), dropTitle: $("drop-title"), fileList: $("file-list"), options: $("options"),
    preview: $("preview-section"), previewTitle: $("preview-title"), previewHelp: $("preview-help"),
    selectionCount: $("selection-count"), pageGrid: $("page-grid"), process: $("process-button"),
    processLabel: $("process-label"), progressWrap: $("progress-wrap"), progressMessage: $("progress-message"),
    progressPercent: $("progress-percent"), progressBar: $("progress-bar"), result: $("result"),
    footer: $("workspace-footer"), toast: $("toast"), privacyDialog: $("privacy-dialog")
  };

  const copy = {
    vi: {
      menuOpen: "Mở danh sách công cụ", menuClose: "Đóng danh sách công cụ", sidebar: "CÔNG CỤ", localProcessing: "Xử lý trên thiết bị", privacyShort: "Riêng tư theo thiết kế", privacyTiny: "Tệp không rời khỏi thiết bị", sideFoot: "Được làm để tài liệu dễ thở hơn.",
      twoSteps: "2 bước đơn giản", fileLimit: "Tối đa 100 MB mỗi tệp", dropMany: "Thả các file PDF vào đây", dropOne: "Thả file PDF vào đây", chooseDevice: "chọn từ thiết bị", dropOr: "hoặc", filePrivacy: "Chỉ bạn có quyền truy cập tệp của mình.", footerCare: "Được tạo với sự quan tâm dành cho tài liệu của bạn", footerFree: "Miễn phí · Không cần tài khoản",
      rangesKeep: "Trang muốn giữ lại", rangesDelete: "Trang muốn xóa", rangeExample: "Ví dụ: 1, 3-5, 8", rangePlaceholder: "Nhập số trang hoặc khoảng trang", rangeHint: "Dùng dấu phẩy để chọn nhiều trang. Số trang bắt đầu từ 1.", rangeBlank: "Nhập ít nhất một số trang.", rangeInvalid: (token) => `Khoảng trang “${token}” không hợp lệ.`, rangeOrder: "Số trang phải lớn hơn 0 và khoảng trang phải theo thứ tự tăng dần.", rangeTotal: (total) => `Tài liệu chỉ có ${total || "?"} trang.`,
      quality: "Độ rõ của hình ảnh", qualityHelp: "Giảm để file nhẹ hơn", resolution: "Độ phân giải", resolutionHelp: "Độ nét của trang sau khi nén", resolutionSharp: "Tăng để giữ chi tiết", compressNote: "Lưu ý:", compressNoteBody: "để giảm dung lượng, mỗi trang sẽ được lưu thành ảnh. Văn bản trong PDF nén sẽ không còn chọn hoặc sao chép được.", epubNoteTitle: "EPUB có thể đổi cỡ chữ.", epubNoteBody: "Các trang PDF sẽ được chuyển thành văn bản liên tục. Bố cục và hình minh họa gốc có thể thay đổi.", documentPdf: "Tài liệu PDF", canvasCompressError: "Không thể nén ảnh trang PDF.",
      ocrLanguage: "Ngôn ngữ trong tài liệu", ocrLanguageHelp: "Chọn ngôn ngữ chính để tăng độ chính xác", ocrNote: "Kết quả là tệp văn bản .txt có thể tìm kiếm và chỉnh sửa. Lần đầu dùng OCR, dữ liệu ngôn ngữ sẽ được tải về trình duyệt.", langVi: "Tiếng Việt", langEn: "Tiếng Anh", langBoth: "Tiếng Anh + Tiếng Việt",
      moveUp: "Chuyển lên", moveDown: "Chuyển xuống", removeFile: "Xóa file này", addFiles: "+  Thêm file PDF", filePdf: "PDF", filesMinimum: "Thêm ít nhất 2 file PDF", chooseFile: "Chọn file để bắt đầu", checkPages: "Kiểm tra lại số trang",
      previewLoading: "Đang đọc các trang…", previewPick: "Chọn trang", previewCount: (n) => `Chọn trang · ${n} trang`, previewHelp: "Nhấp vào trang để điền nhanh số trang vào ô phía trên.", previewWhileLoading: "Bạn có thể chọn trang tại đây hoặc nhập khoảng trang ở trên.", previewError: "Không thể xem trước tệp này", previewErrorHelp: "Kiểm tra file PDF rồi thử lại.", previewLimit: (n) => `Hiển thị 48 trang đầu. Bạn vẫn có thể nhập số trang bất kỳ vào ô phía trên (tổng ${n} trang).`, pageLabel: (n) => `Trang ${n}`, selectedCount: (n) => `Đã chọn ${n} trang`, chooseOrDrop: "Chọn hoặc kéo thả file PDF", rangeAtLeast: "Chọn ít nhất một trang để tiếp tục.", cannotDeleteAll: "Không thể xóa tất cả các trang. Hãy giữ lại ít nhất một trang.",
      wrongType: "Chỉ hỗ trợ file PDF.", tooLarge: (name) => `${name} vượt quá giới hạn 100 MB.`, readError: "Không đọc được PDF. Tệp có thể bị lỗi hoặc được bảo vệ bằng mật khẩu.", processError: "Không thể xử lý tệp. Hãy kiểm tra lại file PDF.",
      progressExtract: "Đang tách trang…", progressCreate: "Đang tạo file PDF…", progressDelete: "Đang xóa trang…", progressMerge: (i, n) => `Đang ghép file ${i}/${n}…`, progressOptimize: (i, n) => `Đang tối ưu trang ${i}/${n}…`, progressSaving: "Đang lưu PDF đã nén…", progressText: (i, n) => `Đang trích xuất trang ${i}/${n}…`, progressEpub: "Đang đóng gói sách EPUB…", progressOcrLoad: "Đang tải bộ nhận dạng chữ…", progressOcrLang: "Đang tải dữ liệu ngôn ngữ OCR…", progressOcrRecognize: (p) => `Đang đọc trang… ${p}%`, progressOcrPage: (i, n) => `Đang nhận dạng trang ${i}/${n}…`, progressDone: "Đang xử lý…",
      resultDone: "Đã xử lý xong", download: (name) => `↓  Tải ${name}`, anotherFile: "Xử lý file khác", extractDone: (n, size) => `Đã trích ${n} trang · ${size}`, deleteDone: (n, size) => `Đã xóa ${n} trang · ${size}`, mergeDone: (n, size) => `Đã ghép ${n} file · ${size}`, compressReduced: (n, size) => `Dung lượng giảm khoảng ${n}% · ${size}`, compressDone: (size) => `Đã tối ưu lại tài liệu · ${size}`, epubDone: (n, size) => `Đã chuyển ${n} trang sang EPUB · ${size}`, ocrDone: (n) => `Đã nhận dạng ${n} trang · Văn bản có thể tìm kiếm và chỉnh sửa`, extractSuffix: "-trang-da-chon.pdf", deleteSuffix: "-da-xoa-trang.pdf", compressSuffix: "-nen.pdf", mergedFilename: "cac-file-da-ghep.pdf", ocrSuffix: "-van-ban-ocr.txt",
      privacyTitle: "Tệp của bạn ở lại với bạn.", privacyBody1: "PDF được mở và xử lý ngay trong trình duyệt trên thiết bị này. Chúng tôi không tải lên hay lưu trữ tài liệu của bạn.", privacyBody2: "Các thư viện cần thiết được tải từ CDN để ứng dụng hoạt động. Sau khi tải trang, nội dung PDF chỉ được xử lý cục bộ.", understood: "Đã hiểu", close: "Đóng", privacyInfo: "Thông tin về quyền riêng tư",
      tools: {
        extract: ["Tách trang", "Tách trang PDF", "Chọn những trang muốn giữ lại trong một tệp mới.", "Tạo PDF mới"],
        merge: ["Ghép PDF", "Ghép nhiều file PDF", "Thêm từ hai file trở lên, rồi sắp xếp thứ tự trước khi ghép.", "Ghép các file PDF"],
        compress: ["Nén PDF", "Nén dung lượng PDF", "Điều chỉnh chất lượng ảnh để cân bằng dung lượng và độ rõ nét.", "Nén file PDF"],
        delete: ["Xóa trang", "Xóa trang khỏi PDF", "Chọn những trang cần xóa khỏi tài liệu.", "Xóa trang đã chọn"],
        epub: ["PDF sang EPUB", "Chuyển PDF sang EPUB", "Trích xuất văn bản và tạo sách EPUB có thể điều chỉnh cỡ chữ.", "Tạo file EPUB"],
        ocr: ["Nhận dạng chữ", "Nhận dạng chữ trong PDF", "Chọn ngôn ngữ nhận dạng. Tệp scan được đọc ngay trên thiết bị.", "Nhận dạng văn bản"]
      }
    },
    en: {
      menuOpen: "Open tools menu", menuClose: "Close tools menu", sidebar: "TOOLS", localProcessing: "Processed on your device", privacyShort: "Private by design", privacyTiny: "Files stay on your device", sideFoot: "Made to make documents feel lighter.",
      twoSteps: "Just 2 simple steps", fileLimit: "Up to 100 MB per file", dropMany: "Drop PDF files here", dropOne: "Drop a PDF here", chooseDevice: "choose from device", dropOr: "or", filePrivacy: "Only you can access your files.", footerCare: "Made with care for your documents", footerFree: "Free · No account needed",
      rangesKeep: "Pages to keep", rangesDelete: "Pages to delete", rangeExample: "Example: 1, 3-5, 8", rangePlaceholder: "Enter page numbers or ranges", rangeHint: "Use commas to select multiple pages. Page numbering starts at 1.", rangeBlank: "Enter at least one page number.", rangeInvalid: (token) => `The page range “${token}” is invalid.`, rangeOrder: "Page numbers must be greater than 0 and ranges must be in ascending order.", rangeTotal: (total) => `This document has only ${total || "?"} pages.`,
      quality: "Image quality", qualityHelp: "Lower it to make the file smaller", resolution: "Resolution", resolutionHelp: "Page sharpness after compression", resolutionSharp: "Raise it to preserve detail", compressNote: "Note:", compressNoteBody: "to reduce file size, each page is saved as an image. Text in the compressed PDF can no longer be selected or copied.", epubNoteTitle: "EPUB text can be resized.", epubNoteBody: "PDF pages are converted into flowing text. The original layout and illustrations may change.", documentPdf: "PDF document", canvasCompressError: "Could not compress the page image.",
      ocrLanguage: "Document language", ocrLanguageHelp: "Choose the main language for better accuracy", ocrNote: "The result is a searchable and editable .txt file. Language data downloads to your browser the first time you use OCR.", langVi: "Vietnamese", langEn: "English", langBoth: "English + Vietnamese",
      moveUp: "Move up", moveDown: "Move down", removeFile: "Remove this file", addFiles: "+  Add PDF files", filePdf: "PDF", filesMinimum: "Add at least 2 PDF files", chooseFile: "Choose a file to begin", checkPages: "Check the page numbers",
      previewLoading: "Loading pages…", previewPick: "Select pages", previewCount: (n) => `Select pages · ${n} pages`, previewHelp: "Click a page to add or remove it from the selection above.", previewWhileLoading: "Select pages here or enter page ranges above.", previewError: "Could not preview this file", previewErrorHelp: "Check the PDF and try again.", previewLimit: (n) => `Showing the first 48 pages. You can enter any page number above ( ${n} pages total).`, pageLabel: (n) => `Page ${n}`, selectedCount: (n) => `${n} pages selected`, chooseOrDrop: "Choose or drag and drop a PDF", rangeAtLeast: "Select at least one page to continue.", cannotDeleteAll: "You can’t delete every page. Keep at least one page.",
      wrongType: "Only PDF files are supported.", tooLarge: (name) => `${name} exceeds the 100 MB limit.`, readError: "Could not read the PDF. It may be damaged or password-protected.", processError: "Could not process this file. Please check the PDF.",
      progressExtract: "Extracting pages…", progressCreate: "Creating PDF…", progressDelete: "Deleting pages…", progressMerge: (i, n) => `Merging file ${i}/${n}…`, progressOptimize: (i, n) => `Optimizing page ${i}/${n}…`, progressSaving: "Saving compressed PDF…", progressText: (i, n) => `Extracting text from page ${i}/${n}…`, progressEpub: "Packaging EPUB…", progressOcrLoad: "Loading text recognition…", progressOcrLang: "Loading OCR language data…", progressOcrRecognize: (p) => `Reading page… ${p}%`, progressOcrPage: (i, n) => `Recognizing page ${i}/${n}…`, progressDone: "Processing…",
      resultDone: "Your file is ready", download: (name) => `↓  Download ${name}`, anotherFile: "Process another file", extractDone: (n, size) => `Extracted ${n} pages · ${size}`, deleteDone: (n, size) => `Deleted ${n} pages · ${size}`, mergeDone: (n, size) => `Merged ${n} files · ${size}`, compressReduced: (n, size) => `Reduced file size by about ${n}% · ${size}`, compressDone: (size) => `Document optimized · ${size}`, epubDone: (n, size) => `Converted ${n} pages to EPUB · ${size}`, ocrDone: (n) => `Recognized ${n} pages · Searchable and editable text`, extractSuffix: "-selected-pages.pdf", deleteSuffix: "-pages-deleted.pdf", compressSuffix: "-compressed.pdf", mergedFilename: "merged-pdfs.pdf", ocrSuffix: "-recognized-text.txt",
      privacyTitle: "Your files stay with you.", privacyBody1: "PDFs are opened and processed in your browser on this device. We do not upload or store your documents.", privacyBody2: "The libraries needed to run this app load from a CDN. Once loaded, your PDF content is processed locally.", understood: "Got it", close: "Close", privacyInfo: "Privacy information",
      tools: {
        extract: ["Extract pages", "Extract PDF pages", "Choose the pages to keep in a new file.", "Create new PDF"],
        merge: ["Merge PDFs", "Merge PDF files", "Add two or more files, then arrange them before merging.", "Merge PDF files"],
        compress: ["Compress", "Compress PDF", "Adjust image quality to balance file size and clarity.", "Compress PDF"],
        delete: ["Delete pages", "Delete PDF pages", "Choose the pages to remove from the document.", "Delete selected pages"],
        epub: ["PDF to EPUB", "Convert PDF to EPUB", "Extract text and create an EPUB with adjustable type size.", "Create EPUB"],
        ocr: ["Recognize text", "OCR scanned PDF", "Choose a recognition language. Scanned pages are processed on this device.", "Recognize text"]
      }
    }
  };

  for (const locale of ['vi', 'en']) {
    const extra = DocumentTools.translations[locale];
    Object.assign(copy[locale].tools, extra.tools);
    for (const [key, value] of Object.entries(extra)) if (key !== 'tools') copy[locale][key] = value;
  }

  let language = localStorage.getItem("pdftoolkit-language") === "en" ? "en" : "vi";
  const t = (key, ...args) => {
    const value = copy[language][key];
    return typeof value === "function" ? value(...args) : value;
  };
  const toolText = (tool, index) => copy[language].tools[tool][index];
  const iconSvg = (tool) => {
    const icons = {
      extract: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7 3.5h10.5l5.5 5.8v10.2M17.5 4v5.8H23M10 14h8M10 18h5M7 3.5v24A1.5 1.5 0 0 0 8.5 29H17"/><path d="M18 23h10m-4-4 4 4-4 4"/></svg>',
      merge: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H17l5 5v5M17 4v5h5"/><path d="M10 9h4M8 9.5v15A1.5 1.5 0 0 0 9.5 26H13"/><path d="M22 16v12m-4-4 4 4 4-4M16 20h12"/></svg>',
      compress: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 3.5h11l6 6v18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 7 27.5v-22A2 2 0 0 1 8 3.5Z"/><path d="M18.5 4v6h6M11 16h10M11 20h8"/><path d="m10 25 3-3m-3 0v3h3m10-3-3 3m3 0v-3h-3"/></svg>',
      delete: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 3.5h11l6 6v18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 7 27.5v-22A2 2 0 0 1 8 3.5Z"/><path d="M18.5 4v6h6M11 15h10M11 19h6"/><path d="m19 22 6 6m0-6-6 6"/></svg>',
      epub: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 3.5h11l6 6v18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 7 27.5v-22A2 2 0 0 1 8 3.5Z"/><path d="M18.5 4v6h6M11 16h10M11 20h10M11 24h6"/><path d="M22 15v2m0 3v2"/></svg>',
      ocr: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 3.5h11l6 6v18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 7 27.5v-22A2 2 0 0 1 8 3.5Z"/><path d="M18.5 4v6h6M11 16h6m-6 4h5"/><path d="m20 22 2-5 2 5m-3.3-1.5h2.6"/></svg>'
    };
    return icons[tool] || DocumentTools.icons[tool];
  };

  let activeTool = "extract";
  let files = [];
  let selectedPages = new Set();
  let pageCount = 0;
  let rangeError = "";
  let busy = false;
  let previewToken = 0;
  let toastTimer;
  let latestObjectUrl = "";

  if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  }

  function setTool(tool) {
    if (busy || !copy[language].tools[tool]) return;
    previewToken++;
    activeTool = tool;
    files = [];
    selectedPages = new Set();
    pageCount = 0;
    rangeError = "";
    elements.nav.forEach((button) => {
      button.classList.toggle('active', button.dataset.tool === tool);
      if (button.dataset.tool === tool) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    elements.toolNumber.innerHTML = iconSvg(tool);
    elements.toolNumber.className = `tool-number ${toolColorClass(tool)}`;
    elements.toolTitle.textContent = toolText(tool, 1);
    elements.toolDescription.textContent = toolText(tool, 2);
    elements.fileInput.multiple = tool === "merge";
    elements.fileInput.accept = tool === 'wordpdf' ? '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'application/pdf,.pdf';
    elements.dropzone.setAttribute('aria-label', t(tool === 'wordpdf' ? 'chooseWord' : 'chooseOrDrop'));
    document.querySelector('.pdf-chip').textContent = tool === 'wordpdf' ? 'DOCX' : 'PDF';
    elements.fileInput.value = "";
    elements.dropTitle.textContent = tool === "wordpdf" ? t("dropWord") : tool === "merge" ? t("dropMany") : t("dropOne");
    elements.preview.hidden = true;
    elements.fileList.hidden = true;
    elements.options.hidden = true;
    elements.result.hidden = true;
    elements.progressWrap.hidden = true;
    elements.footer.hidden = false;
    elements.pageGrid.innerHTML = "";
    elements.processLabel.textContent = t("chooseFile");
    elements.process.disabled = true;
    renderOptions();
    updateActionState();
  }

  function toolColorClass(tool) {
    return { extract: "icon-green", merge: "icon-violet", compress: "icon-red", delete: "icon-pink", epub: "icon-purple", ocr: "icon-leaf", pdfword: "icon-blue", wordpdf: "icon-red", unlock: "icon-violet" }[tool];
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    updateMobileMenu($("mobile-menu-toggle").getAttribute("aria-expanded") === "true");
    document.title = `PDFToolKit — ${language === "vi" ? "Bộ công cụ PDF" : "PDF tools"}`;
    document.querySelectorAll("[data-i18n]").forEach((node) => { node.textContent = t(node.dataset.i18n); });
    document.querySelectorAll("[data-nav-label]").forEach((node) => { node.textContent = toolText(node.dataset.navLabel, 0); });
    document.querySelectorAll("[data-language]").forEach((button) => {
      const selected = button.dataset.language === language;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    elements.toolTitle.textContent = toolText(activeTool, 1);
    elements.toolDescription.textContent = toolText(activeTool, 2);
    elements.dropTitle.textContent = activeTool === "wordpdf" ? t("dropWord") : activeTool === "merge" ? t("dropMany") : t("dropOne");
    elements.dropzone.setAttribute("aria-label", t(activeTool === "wordpdf" ? "chooseWord" : "chooseOrDrop"));
    $("privacy-info").setAttribute("aria-label", t("privacyInfo"));
    $("dialog-close").setAttribute("aria-label", t("close"));

    const extraValues = Object.fromEntries(['word-mode', 'word-page-size', 'pdf-password'].map((id) => [id, $(id)?.value]));
    const oldRange = $("page-ranges")?.value;
    const oldQuality = $("quality-slider")?.value;
    const oldResolution = $("resolution-slider")?.value;
    const oldOcrLanguage = $("ocr-language")?.value;
    renderOptions();
    for (const [id, value] of Object.entries(extraValues)) if ($(id) && value !== undefined) $(id).value = value;
    if ($("page-ranges") && oldRange !== undefined) {
      $("page-ranges").value = oldRange;
      try { selectedPages = new Set(parseRanges(oldRange, pageCount)); rangeError = ""; }
      catch (error) { selectedPages = new Set(); rangeError = oldRange.trim() ? error.message : ""; }
    }
    if ($("quality-slider") && oldQuality) {
      $("quality-slider").value = oldQuality;
      $("quality-value").textContent = `${oldQuality}%`;
    }
    if ($("resolution-slider") && oldResolution) {
      $("resolution-slider").value = oldResolution;
      $("resolution-value").textContent = `${(Number(oldResolution) / 100).toFixed(1)}×`;
    }
    if ($("ocr-language") && oldOcrLanguage) $("ocr-language").value = oldOcrLanguage;
    if (files.length) renderFileList();
    if (!elements.result.hidden) {
      const title = elements.result.querySelector(".result-head strong");
      const link = elements.result.querySelector(".download-link");
      const reset = elements.result.querySelector(".reset-button");
      if (title) title.textContent = t("resultDone");
      if (link) link.textContent = t("download", link.download);
      if (reset) reset.textContent = t("anotherFile");
    }
    if (pageCount && !elements.preview.hidden) {
      elements.previewTitle.textContent = t("previewCount", pageCount);
      elements.previewHelp.textContent = t("previewHelp");
      elements.pageGrid.querySelectorAll(".page-card").forEach((card) => {
        const number = Number(card.dataset.page);
        card.setAttribute("aria-label", t("pageLabel", number));
        const label = card.querySelector(".page-index");
        if (label) label.textContent = t("pageLabel", number);
      });
      const limit = elements.pageGrid.querySelector(".preview-limit");
      if (limit) limit.textContent = t("previewLimit", pageCount);
      updateSelectionUI();
    } else if (!elements.preview.hidden && [copy.vi.previewLoading, copy.en.previewLoading].includes(elements.previewTitle.textContent)) {
      elements.previewTitle.textContent = t("previewLoading");
      elements.previewHelp.textContent = t("previewWhileLoading");
    }
    updateRangeError();
    updateActionState();
  }

  function formatBytes(bytes) {
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }

  function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 3600);
  }

  function renderOptions() {
    elements.options.replaceChildren();
    if (DocumentTools.icons[activeTool]) {
      elements.options.append(DocumentTools.renderOptions(activeTool, t));
      elements.options.hidden = false;
      return;
    }
    const holder = document.createElement("div");
    if (activeTool === "extract" || activeTool === "delete") {
      holder.innerHTML = `<label class="field-label" for="page-ranges"><span>${activeTool === "extract" ? t("rangesKeep") : t("rangesDelete")}</span><small>${t("rangeExample")}</small></label><input class="range-input" id="page-ranges" type="text" inputmode="text" autocomplete="off" placeholder="${t("rangePlaceholder")}" aria-describedby="range-hint" /><div class="field-hint" id="range-hint">${t("rangeHint")}</div><div class="range-error" id="range-error" hidden></div>`;
      const input = holder.querySelector("#page-ranges");
      input.addEventListener("input", () => {
        try {
          selectedPages = new Set(parseRanges(input.value, pageCount));
          rangeError = "";
        } catch (error) {
          selectedPages = new Set();
          rangeError = input.value.trim() ? error.message : "";
        }
        updateSelectionUI();
        updateActionState();
      });
    } else if (activeTool === "compress") {
      holder.innerHTML = `<div class="control-row"><div class="control-copy"><strong>${t("quality")}</strong><span>${t("qualityHelp")}</span></div><input id="quality-slider" class="range-slider" type="range" min="45" max="90" value="70" /><span class="slider-value" id="quality-value">70%</span></div><div class="control-row"><div class="control-copy"><strong>${t("resolution")}</strong><span>${t("resolutionHelp")}</span></div><input id="resolution-slider" class="range-slider" type="range" min="100" max="190" value="140" /><span class="slider-value" id="resolution-value">1.4×</span></div><div class="info-note"><strong>${t("compressNote")}</strong> ${t("compressNoteBody")}</div>`;
      holder.querySelector("#quality-slider").addEventListener("input", (event) => { holder.querySelector("#quality-value").textContent = `${event.target.value}%`; });
      holder.querySelector("#resolution-slider").addEventListener("input", (event) => { holder.querySelector("#resolution-value").textContent = `${(Number(event.target.value) / 100).toFixed(1)}×`; });
    } else if (activeTool === "epub") {
      holder.innerHTML = `<div class="info-note"><strong>${t("epubNoteTitle")}</strong> ${t("epubNoteBody")}</div>`;
    } else if (activeTool === "ocr") {
      holder.innerHTML = `<label class="field-label" for="ocr-language"><span>${t("ocrLanguage")}</span><small>${t("ocrLanguageHelp")}</small></label><select class="select-input" id="ocr-language"><option value="vie">${t("langVi")}</option><option value="eng">${t("langEn")}</option><option value="eng+vie">${t("langBoth")}</option></select><div class="info-note">${t("ocrNote")}</div>`;
    }
    elements.options.append(holder);
    elements.options.hidden = false;
    if (activeTool === "extract" || activeTool === "delete") updateRangeError();
  }

  function renderFileList() {
    elements.fileList.replaceChildren();
    files.forEach((entry, index) => {
      const row = document.createElement("div");
      row.className = "file-row";
      const badge = document.createElement("div"); badge.className = "file-badge"; badge.textContent = activeTool === "wordpdf" ? "DOCX" : "PDF";
      const details = document.createElement("div"); details.className = "file-details";
      const name = document.createElement("strong"); name.textContent = entry.file.name;
      const size = document.createElement("span"); size.textContent = formatBytes(entry.file.size);
      details.append(name, size);
      const actions = document.createElement("div"); actions.className = "file-actions";
      if (activeTool === "merge") {
        const up = document.createElement("button"); up.className = "file-action"; up.type = "button"; up.textContent = "↑"; up.title = t("moveUp"); up.disabled = index === 0;
        up.addEventListener("click", () => moveFile(index, -1));
        const down = document.createElement("button"); down.className = "file-action"; down.type = "button"; down.textContent = "↓"; down.title = t("moveDown"); down.disabled = index === files.length - 1;
        down.addEventListener("click", () => moveFile(index, 1));
        actions.append(up, down);
      }
      const remove = document.createElement("button"); remove.className = "file-action remove"; remove.type = "button"; remove.textContent = "×"; remove.title = t("removeFile");
      remove.addEventListener("click", () => removeFile(index));
      actions.append(remove);
      row.append(badge, details, actions);
      elements.fileList.append(row);
    });
    if (activeTool === "merge" && files.length) {
      const add = document.createElement("button"); add.className = "add-files"; add.type = "button"; add.textContent = t("addFiles");
      add.addEventListener("click", (event) => { event.stopPropagation(); elements.fileInput.click(); });
      elements.fileList.append(add);
    }
    elements.fileList.hidden = files.length === 0;
  }

  function moveFile(index, direction) {
    if (busy) return;
    const next = index + direction;
    if (next < 0 || next >= files.length) return;
    [files[index], files[next]] = [files[next], files[index]];
    renderFileList(); updateActionState();
  }

  function removeFile(index) {
    if (busy) return;
    previewToken++;
    files.splice(index, 1);
    selectedPages = new Set(); pageCount = 0;
    elements.preview.hidden = true;
    renderFileList();
    if (files.length && (activeTool === "extract" || activeTool === "delete")) loadPreview(files[0].file);
    updateActionState();
  }

  async function acceptFiles(inputFiles) {
    if (busy) return;
    const incoming = Array.from(inputFiles || []);
    if (!incoming.length) return;
    const valid = incoming.filter((file) => activeTool === "wordpdf" ? /\.docx$/i.test(file.name) : file.type === "application/pdf" || /\.pdf$/i.test(file.name));
    if (valid.length !== incoming.length) showToast(t(activeTool === "wordpdf" ? "wordTypeError" : "wrongType"));
    const sizeOk = valid.filter((file) => {
      if (file.size > 100 * 1024 * 1024) { showToast(t("tooLarge", file.name)); return false; }
      return true;
    });
    if (!sizeOk.length) return;
    if (activeTool === "merge") {
      const known = new Set(files.map((entry) => `${entry.file.name}:${entry.file.size}:${entry.file.lastModified}`));
      sizeOk.forEach((file) => { const key = `${file.name}:${file.size}:${file.lastModified}`; if (!known.has(key)) { files.push({ file }); known.add(key); } });
    } else {
      files = [{ file: sizeOk[0] }];
      selectedPages = new Set(); pageCount = 0; rangeError = "";
    }
    elements.result.hidden = true;
    elements.progressWrap.hidden = true;
    elements.footer.hidden = false;
    renderFileList();
    if ((activeTool === "extract" || activeTool === "delete") && files.length) await loadPreview(files[0].file);
    updateActionState();
  }

  async function loadPreview(file) {
    const token = ++previewToken;
    elements.preview.hidden = false;
    elements.pageGrid.replaceChildren();
    elements.previewTitle.textContent = t("previewLoading");
    elements.previewHelp.textContent = t("previewWhileLoading");
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const pdf = await pdfjsLib.getDocument({ data: bytes }).promise;
      if (token !== previewToken) return;
      pageCount = pdf.numPages;
      elements.previewTitle.textContent = t("previewCount", pageCount);
      elements.previewHelp.textContent = t("previewHelp");
      const visibleCount = Math.min(pageCount, 48);
      const fragment = document.createDocumentFragment();
      for (let number = 1; number <= visibleCount; number += 1) {
        const card = document.createElement("button");
        card.type = "button"; card.className = "page-card"; card.dataset.page = String(number); card.setAttribute("aria-label", t("pageLabel", number));
        const placeholder = document.createElement("div"); placeholder.className = "page-placeholder"; placeholder.textContent = "…";
        const check = document.createElement("span"); check.className = "page-check";
        const label = document.createElement("span"); label.className = "page-index"; label.textContent = t("pageLabel", number);
        card.append(placeholder, check, label);
        card.addEventListener("click", () => togglePage(number));
        fragment.append(card);
      }
      if (pageCount > visibleCount) {
        const note = document.createElement("div"); note.className = "preview-limit"; note.textContent = t("previewLimit", pageCount);
        fragment.append(note);
      }
      elements.pageGrid.append(fragment);
      updateSelectionUI();
      for (let number = 1; number <= visibleCount; number += 1) {
        if (token !== previewToken) return;
        try {
          const page = await pdf.getPage(number);
          const viewport = page.getViewport({ scale: 0.22 });
          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d", { alpha: false });
          canvas.width = Math.ceil(viewport.width * 1.5); canvas.height = Math.ceil(viewport.height * 1.5);
          await page.render({ canvasContext: context, viewport: page.getViewport({ scale: 0.33 }) }).promise;
          const card = elements.pageGrid.querySelector(`[data-page="${number}"]`);
          if (card && token === previewToken) card.replaceChild(canvas, card.firstChild);
        } catch (_) { /* A single damaged thumbnail should not block the rest of the document. */ }
      }
    } catch (error) {
      if (token !== previewToken) return;
      pageCount = 0;
      elements.previewTitle.textContent = t("previewError");
      elements.previewHelp.textContent = t("previewErrorHelp");
      showToast(t("readError"));
      updateActionState();
    }
  }

  function togglePage(number) {
    if (selectedPages.has(number)) selectedPages.delete(number); else selectedPages.add(number);
    const input = $("page-ranges");
    if (input) input.value = encodeRanges(selectedPages);
    rangeError = ""; updateRangeError(); updateSelectionUI(); updateActionState();
  }

  function encodeRanges(set) {
    const values = Array.from(set).sort((a, b) => a - b);
    if (!values.length) return "";
    const ranges = [];
    let start = values[0], previous = values[0];
    for (let index = 1; index <= values.length; index += 1) {
      const current = values[index];
      if (current === previous + 1) { previous = current; continue; }
      ranges.push(start === previous ? String(start) : `${start}-${previous}`);
      start = previous = current;
    }
    return ranges.join(", ");
  }

  function parseRanges(value, total) {
    if (!value.trim()) throw new Error(t("rangeBlank"));
    const result = new Set();
    for (const raw of value.split(",")) {
      const token = raw.trim();
      const match = token.match(/^(\d+)\s*(?:-\s*(\d+))?$/);
      if (!match) throw new Error(t("rangeInvalid", token));
      const start = Number(match[1]);
      const end = match[2] ? Number(match[2]) : start;
      if (!start || !end || start > end) throw new Error(t("rangeOrder"));
      if (!total || end > total) throw new Error(t("rangeTotal", total));
      for (let page = start; page <= end; page += 1) result.add(page);
    }
    return Array.from(result).sort((a, b) => a - b);
  }

  function updateSelectionUI() {
    elements.pageGrid.querySelectorAll(".page-card").forEach((card) => card.classList.toggle("selected", selectedPages.has(Number(card.dataset.page))));
    elements.selectionCount.textContent = selectedPages.size ? t("selectedCount", selectedPages.size) : "";
    updateRangeError();
  }

  function updateRangeError() {
    const error = $("range-error");
    if (!error) return;
    error.textContent = rangeError;
    error.hidden = !rangeError;
  }

  function updateActionState() {
    if (busy) return;
    const hasFiles = files.length > 0;
    let enabled = hasFiles;
    let label = t("chooseFile");
    if (activeTool === "merge") {
      enabled = files.length >= 2;
      label = files.length < 2 ? t("filesMinimum") : toolText("merge", 3);
    } else if (activeTool === "extract" || activeTool === "delete") {
      enabled = hasFiles && pageCount > 0 && selectedPages.size > 0 && !rangeError;
      label = rangeError ? t("checkPages") : hasFiles ? toolText(activeTool, 3) : t("chooseFile");
    } else {
      label = hasFiles ? toolText(activeTool, 3) : t("chooseFile");
    }
    elements.process.disabled = !enabled;
    elements.processLabel.textContent = label;
  }

  function setBusy(value) {
    busy = value;
    elements.process.disabled = value || !files.length;
    elements.processLabel.textContent = value ? t("progressDone") : toolText(activeTool, 3);
    elements.fileInput.disabled = value;
    elements.nav.forEach((button) => { button.disabled = value; });
    elements.fileList.querySelectorAll('button').forEach((button) => { button.disabled = value; });
    elements.options.querySelectorAll('input, select').forEach((input) => { input.disabled = value; });
    document.querySelectorAll('[data-language]').forEach((button) => { button.disabled = value; });
    if (!value) renderFileList();
    elements.dropzone.setAttribute("aria-disabled", String(value));
  }

  function progress(message, percent) {
    elements.progressWrap.hidden = false;
    elements.progressMessage.textContent = message;
    const safePercent = Math.max(0, Math.min(100, Math.round(percent)));
    elements.progressPercent.textContent = `${safePercent}%`;
    elements.progressBar.style.width = `${safePercent}%`;
  }

  function showResult(blob, filename, detail) {
    if (latestObjectUrl) URL.revokeObjectURL(latestObjectUrl);
    latestObjectUrl = URL.createObjectURL(blob);
    elements.result.replaceChildren();
    const head = document.createElement("div"); head.className = "result-head";
    const check = document.createElement("span"); check.className = "result-check"; check.textContent = "✓";
    const copy = document.createElement("div");
    const title = document.createElement("strong"); title.textContent = t("resultDone");
    const description = document.createElement("span"); description.textContent = detail || `${filename} · ${formatBytes(blob.size)}`;
    copy.append(title, description); head.append(check, copy);
    const actions = document.createElement("div"); actions.className = "result-actions";
    const link = document.createElement("a"); link.className = "download-link"; link.href = latestObjectUrl; link.download = filename; link.textContent = t("download", filename);
    const reset = document.createElement("button"); reset.className = "reset-button"; reset.type = "button"; reset.textContent = t("anotherFile");
    reset.addEventListener("click", () => { elements.result.hidden = true; elements.progressWrap.hidden = true; elements.footer.hidden = false; files = []; selectedPages = new Set(); pageCount = 0; renderFileList(); elements.preview.hidden = true; updateActionState(); });
    actions.append(link, reset); elements.result.append(head, actions);
    elements.result.hidden = false;
    elements.progressWrap.hidden = true;
    elements.footer.hidden = true;
    elements.result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function baseName(file) { return file.name.replace(/\.pdf$/i, ""); }

  async function processCurrent() {
    if (busy || !files.length) return;
    if (activeTool === "merge" && files.length < 2) return;
    setBusy(true); elements.result.hidden = true;
    try {
      if (activeTool === "extract") await extractPages();
      else if (activeTool === "delete") await deletePages();
      else if (activeTool === "merge") await mergePdfs();
      else if (activeTool === "compress") await compressPdf();
      else if (activeTool === "epub") await convertToEpub();
      else if (activeTool === "ocr") await recognizeText();
      else if (DocumentTools.icons[activeTool]) {
        const result = await DocumentTools.run(activeTool, {
          file: files[0].file, t, progress,
          options: { mode: $('word-mode')?.value, pageSize: $('word-page-size')?.value, password: $('pdf-password')?.value || '' },
        });
        if ($('pdf-password')) $('pdf-password').value = '';
        showResult(result.blob, result.filename, t(result.unlocked ? 'unlockedDone' : 'conversionDone', formatBytes(result.blob.size)) + (result.warning ? ` · ${result.warning}` : ''));
      }
    } catch (error) {
      console.error(error);
      elements.progressWrap.hidden = true;
      showToast(error && error.message ? error.message : t("processError"));
    } finally {
      setBusy(false);
      updateActionState();
    }
  }

  function getSelectedPages() {
    const input = $("page-ranges");
    const pages = parseRanges(input ? input.value : "", pageCount);
    if (!pages.length) throw new Error(t("rangeAtLeast"));
    return pages;
  }

  async function extractPages() {
    const source = files[0].file;
    const chosen = getSelectedPages();
    progress(t("progressExtract"), 15);
    const document = await PDFLib.PDFDocument.load(await source.arrayBuffer());
    const output = await PDFLib.PDFDocument.create();
    const copied = await output.copyPages(document, chosen.map((number) => number - 1));
    copied.forEach((page) => output.addPage(page));
    progress(t("progressCreate"), 85);
    const bytes = await output.save();
    showResult(new Blob([bytes], { type: "application/pdf" }), `${baseName(source)}${t("extractSuffix")}`, t("extractDone", chosen.length, formatBytes(bytes.length)));
  }

  async function deletePages() {
    const source = files[0].file;
    const removed = getSelectedPages();
    if (removed.length === pageCount) throw new Error(t("cannotDeleteAll"));
    progress(t("progressDelete"), 15);
    const document = await PDFLib.PDFDocument.load(await source.arrayBuffer());
    removed.map((number) => number - 1).sort((a, b) => b - a).forEach((index) => document.removePage(index));
    progress(t("progressCreate"), 85);
    const bytes = await document.save();
    showResult(new Blob([bytes], { type: "application/pdf" }), `${baseName(source)}${t("deleteSuffix")}`, t("deleteDone", removed.length, formatBytes(bytes.length)));
  }

  async function mergePdfs() {
    const output = await PDFLib.PDFDocument.create();
    for (let index = 0; index < files.length; index += 1) {
      const entry = files[index];
      progress(t("progressMerge", index + 1, files.length), (index / files.length) * 85);
      const source = await PDFLib.PDFDocument.load(await entry.file.arrayBuffer());
      const copied = await output.copyPages(source, source.getPageIndices());
      copied.forEach((page) => output.addPage(page));
    }
    progress(t("progressCreate"), 92);
    const bytes = await output.save();
    showResult(new Blob([bytes], { type: "application/pdf" }), t("mergedFilename"), t("mergeDone", files.length, formatBytes(bytes.length)));
  }

  function renderPdfPage(pdf, number, scale) {
    return pdf.getPage(number).then((page) => {
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
      const context = canvas.getContext("2d", { alpha: false });
      context.fillStyle = "#ffffff"; context.fillRect(0, 0, canvas.width, canvas.height);
      return page.render({ canvasContext: context, viewport }).promise.then(() => ({ canvas, viewport }));
    });
  }

  async function canvasJpeg(canvas, quality) {
    const blob = await new Promise((resolve, reject) => canvas.toBlob((value) => value ? resolve(value) : reject(new Error(t("canvasCompressError"))), "image/jpeg", quality));
    return new Uint8Array(await blob.arrayBuffer());
  }

  async function compressPdf() {
    const source = files[0].file;
    const quality = Number($("quality-slider").value) / 100;
    const scale = Number($("resolution-slider").value) / 100;
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await source.arrayBuffer()) }).promise;
    const output = await PDFLib.PDFDocument.create();
    for (let number = 1; number <= pdf.numPages; number += 1) {
      progress(t("progressOptimize", number, pdf.numPages), ((number - 1) / pdf.numPages) * 90);
      const { canvas, viewport } = await renderPdfPage(pdf, number, scale);
      const image = await output.embedJpg(await canvasJpeg(canvas, quality));
      const page = output.addPage([viewport.width / scale, viewport.height / scale]);
      page.drawImage(image, { x: 0, y: 0, width: page.getWidth(), height: page.getHeight() });
      canvas.width = 0; canvas.height = 0;
    }
    progress(t("progressSaving"), 94);
    const bytes = await output.save({ useObjectStreams: true });
    const reduction = Math.round((1 - bytes.length / source.size) * 100);
    const detail = reduction > 0 ? t("compressReduced", reduction, formatBytes(bytes.length)) : t("compressDone", formatBytes(bytes.length));
    showResult(new Blob([bytes], { type: "application/pdf" }), `${baseName(source)}${t("compressSuffix")}`, detail);
  }

  function xmlEscape(value) { return escapeHtml(value).replace(/\u0000/g, ""); }

  async function convertToEpub() {
    const source = files[0].file;
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await source.arrayBuffer()) }).promise;
    const paragraphs = [];
    const title = baseName(source) || t("documentPdf");
    for (let number = 1; number <= pdf.numPages; number += 1) {
      progress(t("progressText", number, pdf.numPages), ((number - 1) / pdf.numPages) * 85);
      const page = await pdf.getPage(number);
      const content = await page.getTextContent();
      const text = content.items.map((item) => item.str + (item.hasEOL ? "\n" : " ")).join("").replace(/[\t ]+/g, " ").trim();
      const lines = text.split(/\n+/).map((line) => line.trim()).filter(Boolean);
      paragraphs.push(`<section><h2>${xmlEscape(t("pageLabel", number))}</h2>${lines.length ? lines.map((line) => `<p>${xmlEscape(line)}</p>`).join("") : "<p></p>"}</section>`);
    }
    const identifier = `urn:uuid:${globalThis.crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`}`;
    const epubLang = language === "en" ? "en" : "vi";
    const xhtml = `<?xml version="1.0" encoding="UTF-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="${epubLang}"><head><title>${xmlEscape(title)}</title><link rel="stylesheet" type="text/css" href="styles.css" /></head><body><h1>${xmlEscape(title)}</h1>${paragraphs.join("")}</body></html>`;
    const navTitle = language === "en" ? "Contents" : "Mục lục";
    const nav = `<?xml version="1.0" encoding="UTF-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="${epubLang}"><head><title>${navTitle}</title></head><body><nav epub:type="toc" id="toc"><h1>${navTitle}</h1><ol><li><a href="content.xhtml">${xmlEscape(title)}</a></li></ol></nav></body></html>`;
    const opf = `<?xml version="1.0" encoding="UTF-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="book-id" xml:lang="${epubLang}"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="book-id">${identifier}</dc:identifier><dc:title>${xmlEscape(title)}</dc:title><dc:language>${epubLang}</dc:language><meta property="dcterms:modified">${new Date().toISOString().slice(0, 19)}Z</meta></metadata><manifest><item id="content" href="content.xhtml" media-type="application/xhtml+xml"/><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="css" href="styles.css" media-type="text/css"/></manifest><spine><itemref idref="content"/></spine></package>`;
    const zip = new JSZip();
    zip.file("mimetype", "application/epub+zip", { compression: "STORE" });
    zip.file("META-INF/container.xml", `<?xml version="1.0" encoding="UTF-8"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`);
    zip.file("OEBPS/content.opf", opf);
    zip.file("OEBPS/content.xhtml", xhtml);
    zip.file("OEBPS/nav.xhtml", nav);
    zip.file("OEBPS/styles.css", "body{font-family:serif;line-height:1.65;margin:5%;}h1{font-size:1.8em;}section{margin:2em 0;page-break-after:always;}section h2{font-size:.8em;color:#777;border-bottom:1px solid #ddd;padding-bottom:.4em;}p{margin:.5em 0;text-indent:1em;}");
    progress(t("progressEpub"), 95);
    const bytes = await zip.generateAsync({ type: "uint8array", compression: "DEFLATE", compressionOptions: { level: 6 } });
    showResult(new Blob([bytes], { type: "application/epub+zip" }), `${baseName(source)}.epub`, t("epubDone", pdf.numPages, formatBytes(bytes.length)));
  }

  async function recognizeText() {
    const source = files[0].file;
    const ocrLanguage = $("ocr-language").value;
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await source.arrayBuffer()) }).promise;
    progress(t("progressOcrLoad"), 2);
    let ocrPage = 1;
    const worker = await Tesseract.createWorker(ocrLanguage, 1, {
      logger: (message) => {
        if (message.status === "loading language traineddata") progress(t("progressOcrLang"), 3 + (message.progress || 0) * 12);
        if (message.status === "recognizing text") progress(t("progressOcrRecognize", Math.round((message.progress || 0) * 100)), 15 + ((ocrPage - 1 + (message.progress || 0)) / pdf.numPages) * 82);
      }
    });
    const textPages = [];
    try {
      for (ocrPage = 1; ocrPage <= pdf.numPages; ocrPage += 1) {
        progress(t("progressOcrPage", ocrPage, pdf.numPages), 15 + ((ocrPage - 1) / pdf.numPages) * 82);
        const { canvas } = await renderPdfPage(pdf, ocrPage, 1.55);
        const result = await worker.recognize(canvas);
        textPages.push(`--- ${t("pageLabel", ocrPage)} ---\n${(result.data.text || "").trim()}`);
        canvas.width = 0; canvas.height = 0;
      }
    } finally {
      await worker.terminate();
    }
    const textHeader = language === "en" ? `Recognized text from: ${source.name}` : `Văn bản nhận dạng từ: ${source.name}`;
    const text = `${textHeader}\n\n${textPages.join("\n\n")}`;
    const blob = new Blob(["\uFEFF", text], { type: "text/plain;charset=utf-8" });
    showResult(blob, `${baseName(source)}${t("ocrSuffix")}`, t("ocrDone", pdf.numPages));
  }

  function updateMobileMenu(open, restoreFocus = false) {
    const button = $('mobile-menu-toggle');
    document.querySelector('.sidebar').classList.toggle('menu-open', open);
    if (open) $('tool-navigation').scrollTop = 0;
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', t(open ? 'menuClose' : 'menuOpen'));
    if (restoreFocus) button.focus();
  }
  $('mobile-menu-toggle').addEventListener('click', () => {
    updateMobileMenu($('mobile-menu-toggle').getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && $('mobile-menu-toggle').getAttribute('aria-expanded') === 'true') updateMobileMenu(false, true);
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.sidebar')) updateMobileMenu(false);
  });
  window.matchMedia('(max-width: 1000px)').addEventListener('change', () => updateMobileMenu(false));

  elements.nav.forEach((button) => {
    button.querySelector(".nav-icon").innerHTML = iconSvg(button.dataset.tool);
    button.addEventListener('click', () => {
      if (busy) return;
      const wasOpen = $('mobile-menu-toggle').getAttribute('aria-expanded') === 'true';
      setTool(button.dataset.tool);
      updateMobileMenu(false);
      if (wasOpen) elements.toolTitle.focus({ preventScroll: true });
    });
  });
  document.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", () => {
    if (language === button.dataset.language) return;
    language = button.dataset.language;
    localStorage.setItem("pdftoolkit-language", language);
    applyLanguage();
  }));
  elements.dropzone.addEventListener("click", (event) => { if (!event.target.closest("button") && !busy) elements.fileInput.click(); });
  elements.dropzone.addEventListener("keydown", (event) => { if ((event.key === "Enter" || event.key === " ") && !busy) { event.preventDefault(); elements.fileInput.click(); } });
  elements.browse.addEventListener("click", (event) => { event.stopPropagation(); elements.fileInput.click(); });
  elements.fileInput.addEventListener("change", (event) => { acceptFiles(event.target.files); event.target.value = ""; });
  elements.process.addEventListener("click", processCurrent);
  ["dragenter", "dragover"].forEach((type) => elements.dropzone.addEventListener(type, (event) => { event.preventDefault(); elements.dropzone.classList.add("drag-over"); }));
  ["dragleave", "drop"].forEach((type) => elements.dropzone.addEventListener(type, (event) => { event.preventDefault(); elements.dropzone.classList.remove("drag-over"); }));
  elements.dropzone.addEventListener("drop", (event) => { if (!busy) acceptFiles(event.dataTransfer.files); });
  $("privacy-info").addEventListener("click", () => elements.privacyDialog.showModal());
  $("dialog-close").addEventListener("click", () => elements.privacyDialog.close());
  $("dialog-ok").addEventListener("click", () => elements.privacyDialog.close());
  elements.privacyDialog.addEventListener("click", (event) => { if (event.target === elements.privacyDialog) elements.privacyDialog.close(); });

  setTool("extract");
  applyLanguage();
})();
