# PDF Cover

See the first page of a PDF in your Obsidian note. Double-click the cover or its filename to open the original in your default PDF reader.

[简体中文](./README.zh-CN.md) · [Install from Obsidian Community](https://community.obsidian.md/plugins/pdf-cover) · [Try the example](https://github.com/cremecho/obsidian-pdf-cover/tree/main/docs/example) · [Report a problem](https://github.com/cremecho/obsidian-pdf-cover/issues)

![A note embeds Coastal Atlas.pdf as a first-page cover with the filename underneath.](./docs/cover.png)

## Try it in a note

Drag a PDF from your desktop into a note. Obsidian saves the attachment using your existing file settings. PDF Cover displays its first page in **Live Preview** and **Reading view**. Existing PDF embeds work too.

```md
![[Coastal Atlas.pdf]]
```

Move the cursor off the line to see the cover. Double-click it to read the full document, or focus the cover and press **Enter**. To keep just one reference in Obsidian's own PDF viewer, give that embed a page number.

| In your note | What you get |
| --- | --- |
| `![[Coastal Atlas.pdf]]` | A 240 px cover that shrinks to fit a narrow pane |
| `![[Coastal Atlas.pdf\|180]]` | A smaller, 180 px cover |
| `![[Coastal Atlas.pdf#page=2]]` | The built-in viewer at page 2 |
| `[[Coastal Atlas.pdf]]` | An ordinary file link with its usual behavior |

![The same file shown as a 180 px cover and as a reference to its second page.](./docs/pages.png)

**Try it with a sample.** Save the [two-page PDF](./docs/example/Coastal%20Atlas.pdf) and [example note](./docs/example/Field%20notes.md) in the same vault folder. Open the note and look for the lighthouse on the cover and the route map on page 2.

## Install

PDF Cover is a free community plugin for **Obsidian desktop 1.16.0 or later**. It has no settings to configure.

Open [PDF Cover in the community directory](https://community.obsidian.md/plugins/pdf-cover) and select **Add to Obsidian**, or search for **PDF Cover** by **cremecho** in **Settings → Community plugins → Browse**. Select **Install**, then **Enable**.

### Manual installation

1. Download [main.js](https://github.com/cremecho/obsidian-pdf-cover/releases/latest/download/main.js), [manifest.json](https://github.com/cremecho/obsidian-pdf-cover/releases/latest/download/manifest.json) and [styles.css](https://github.com/cremecho/obsidian-pdf-cover/releases/latest/download/styles.css) from the same [release](https://github.com/cremecho/obsidian-pdf-cover/releases/latest).
2. Place all three files directly in `.obsidian/plugins/pdf-cover/` inside your vault.
3. Open **Settings → Community plugins** and refresh the installed plugin list.
4. Enable **PDF Cover**. If a note was already open, reopen its tab.

Disable PDF Cover to get the built-in viewer back. Your Markdown and attachments stay in place.

## Questions

**Why do I see a link or a full viewer?**

A cover needs a plain PDF embed that starts with `!`. Source mode shows the Markdown. Embeds with a fragment such as `#page=1` or `#height=400` keep their usual viewer. Another plugin that replaces PDF embeds may change what you see.

**Where is the cover image saved?**

Obsidian's bundled PDF.js renders the cover in memory when it approaches the visible area. PDF Cover reads the PDF from your vault. It creates no image files, changes no notes, and leaves attachment naming and storage to Obsidian and your attachment plugins.

**What if the PDF is encrypted or the preview fails?**

Double-click the message to open the file in your reader. If nothing opens, check that the attachment exists and that your operating system has a default app for PDF files.

**Does the plugin send anything over the network?**

No. PDF Cover works offline, requires no account, and collects no telemetry. Opening a document hands the vault file to the PDF reader you chose. That app has its own privacy settings.

## Compatibility and source

The cover and external-open workflow was tested on Windows with Obsidian 1.16.2 and Adobe Acrobat. The plugin uses two internal Obsidian interfaces for PDF embeds and external opening. If an update changes either one, please [report the version, operating system and a minimal example](https://github.com/cremecho/obsidian-pdf-cover/issues/new). Leave private documents out of public reports.

[main.js](./main.js) is the readable source and the file Obsidian runs. No build step or additional dependencies are needed. [MIT license](./LICENSE) · [cremecho](https://github.com/cremecho)
