const { Component, Plugin, Notice, getLanguage, loadPdfJs } = require("obsidian");

const text = getLanguage().startsWith("zh") ? {
  open: "双击或按 Enter 用系统默认应用打开 PDF",
  missing: "PDF 已移动或不存在，请检查附件链接。",
  failed: "无法打开 PDF，请检查系统默认应用。",
  locked: "加密 PDF · 双击打开",
  unavailable: "无法预览 · 双击打开",
  unsupported: "当前 Obsidian 版本缺少所需的 PDF 接口。"
} : {
  open: "Double-click or press Enter to open in your default PDF reader",
  missing: "The PDF has moved or is missing. Check the attachment link.",
  failed: "Could not open the PDF. Check your default PDF reader.",
  locked: "Encrypted PDF · Double-click to open",
  unavailable: "Preview unavailable · Double-click to open",
  unsupported: "This version of Obsidian lacks the required PDF interfaces."
};

class Cover extends Component {
  constructor(plugin, ctx, file) {
    super();
    this.plugin = plugin;
    this.ctx = ctx;
    this.file = file;
    this.containerEl = ctx.containerEl;
    this.revision = 0;
  }

  loadFile() {
    const { plugin, file, containerEl: host } = this;
    const { vault } = plugin.app;
    const doc = host.ownerDocument;
    const ui = this.ui = this.addChild(new Component());
    plugin.covers.add(this);

    const button = doc.createElement("button");
    button.type = "button";
    button.className = "pdf-cover-target interactive-child";
    button.title = text.open;
    const preview = this.preview = doc.createElement("span");
    preview.className = "pdf-cover-page";
    const caption = doc.createElement("span");
    caption.className = "pdf-cover-name";
    button.append(preview, caption);
    host.append(button);
    ui.register(() => {
      this.revision++;
      plugin.covers.delete(this);
      button.remove();
    });

    // Live Preview applies image dimensions after loadFile and can reuse the widget.
    const size = () => {
      button.style.width = (Number(host.getAttribute("width")) || 240) + "px";
      const height = Number(host.getAttribute("height"));
      preview.style.maxHeight = height ? height + "px" : "";
      caption.textContent = host.getAttribute("alt") || file.name;
    };
    size();
    const attrs = new MutationObserver(size);
    attrs.observe(host, { attributeFilter: ["width", "height", "alt"] });
    ui.register(() => attrs.disconnect());
    ui.registerEvent(vault.on("rename", changed => {
      if (changed === file) size();
    }));

    const open = async () => {
      if (file.extension.toLowerCase() !== "pdf" || vault.getAbstractFileByPath(file.path) !== file) {
        new Notice(text.missing);
        return;
      }
      try {
        await plugin.app.openWithDefaultApp(file.path, true);
      } catch (error) {
        console.error("PDF Cover: open failed", error);
        new Notice(text.failed);
      }
    };
    ui.registerDomEvent(button, "mousedown", event => event.stopPropagation());
    ui.registerDomEvent(button, "click", event => {
      event.stopPropagation();
      if (event.detail === 0) open(); // Keyboard activation
    });
    ui.registerDomEvent(button, "dblclick", event => {
      event.stopPropagation();
      event.preventDefault();
      open();
    });

    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      this.refresh();
      ui.registerEvent(vault.on("modify", changed => {
        if (changed === file) this.refresh();
      }));
    }, { rootMargin: "320px" });
    observer.observe(button);
    ui.register(() => observer.disconnect());
  }

  refresh() {
    const revision = ++this.revision;
    const { plugin, file, preview } = this;
    // Bound peak memory when a note contains several large documents.
    plugin.queue = plugin.queue.then(async () => {
      if (revision !== this.revision) return;
      const pdfjs = await loadPdfJs();
      const data = await plugin.app.vault.readBinary(file);
      if (revision !== this.revision) return;
      const task = pdfjs.getDocument({
        data, isEvalSupported: false, cMapPacked: true,
        cMapUrl: "/lib/pdfjs/cmaps/", standardFontDataUrl: "/lib/pdfjs/standard_fonts/",
        wasmUrl: "/lib/pdfjs/wasm/", iccUrl: "/lib/pdfjs/iccs/"
      });
      try {
        const pdf = await task.promise;
        const page = await pdf.getPage(1);
        if (revision !== this.revision) return;
        const { width, height } = page.getViewport({ scale: 1 });
        const scale = Math.min(960 / width, 1800 / height);
        const viewport = page.getViewport({ scale });
        const canvas = preview.ownerDocument.createElement("canvas");
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
        if (revision === this.revision) preview.replaceChildren(canvas);
      } finally {
        await task.destroy();
      }
    }).catch(error => {
      if (revision !== this.revision) return;
      preview.textContent = error.name === "PasswordException" ? text.locked : text.unavailable;
      if (error.name !== "PasswordException") console.warn("PDF Cover: render failed", error);
    });
  }

  restore(factory) {
    this.removeChild(this.ui);
    const original = this.addChild(factory(this.ctx, this.file, ""));
    original.loadFile();
  }
}

module.exports = class PDFCover extends Plugin {
  onload() {
    // Obsidian uses this internal registry for both Reading view and Live Preview.
    const registry = this.app.embedRegistry?.embedByExtension;
    const original = registry?.pdf;
    if (typeof original !== "function" || typeof loadPdfJs !== "function" ||
        typeof this.app.openWithDefaultApp !== "function") {
      throw new Error("PDF Cover: " + text.unsupported);
    }
    this.covers = new Set();
    this.queue = Promise.resolve();
    let active = true;
    const factory = (ctx, file, subpath) => {
      if (!active || subpath || !ctx.showInline || !ctx.containerEl.classList.contains("internal-embed")) {
        return original(ctx, file, subpath);
      }
      return new Cover(this, ctx, file);
    };
    registry.pdf = factory;
    this.register(() => {
      active = false;
      if (registry.pdf === factory) registry.pdf = original;
      for (const cover of this.covers) cover.restore(original);
      this.app.workspace.trigger("post-processor-change");
    });
    this.app.workspace.trigger("post-processor-change");
  }
};
