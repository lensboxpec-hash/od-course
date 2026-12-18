const { Plugin, ItemView, Notice } = require('obsidian');

const VIEW_TYPE = 'abate-embed-viewer';

// Claim key -> needle text (exact text in the untouched backup page) + live URL
const CLAIMS = {
  alagappa: { needle: 'government-recognized certification from Alagappa University', live: 'https://abateinstitutions.com/perinthalmanna/', label: 'Alagappa University Certification', file: 'Web backup file/abateinstitutions.com/pages/08-perinthalmanna.html' },
  kuhs: { needle: '80% marks in Physics', live: 'https://abateinstitutions.com/optometry/bsc-optometry-kuhs.php', label: 'B.Sc. Optometry KUHS — Eligibility (80%)', file: 'Web backup file/abateinstitutions.com/pages/04-bsc-optometry-kuhs.html' },
  chennai: { needle: 'Swiss American International Academy', live: 'https://abateinstitutions.com/chennai/', label: 'Integrated Optometry — Program Highlights', file: 'Web backup file/abateinstitutions.com/pages/12-chennai.html' },
  bsc: { needle: '55% marks in Physics', live: 'https://abateinstitutions.com/optometry/bsc-optometry.php', label: 'B.Sc. Optometry — Course Eligibility (55%)', file: 'Web backup file/abateinstitutions.com/pages/03-bsc-optometry.html' },
  fellowship: { needle: 'aggregate of 60% marks', live: 'https://abateinstitutions.com/optometry/fellowship-optometry.php', label: 'Fellowship — Eligibility & Duration (60%)', file: 'Web backup file/abateinstitutions.com/pages/05-fellowship-optometry.html' },
  salary: { needle: 'typically ranges from', live: 'https://abateinstitutions.com/coimbatore/', label: 'Coimbatore — Fresher Salary FAQ', file: 'Web backup file/abateinstitutions.com/pages/11-coimbatore.html' },
  govt: { needle: 'Optometrist Grade II in the Health Services Department', live: 'https://abateinstitutions.com/news-events/govt-jobs-after-bsc-optometry', label: 'Govt Jobs — Kerala PSC Optometrist Grade II', file: 'Web backup file/abateinstitutions.com/pages/27-govt-jobs-after-bsc.html' },
  history: { needle: 'Started first Optometry college of Kerala in 2005', live: 'https://abateinstitutions.com/about.php', label: 'Our Journey — First Optometry College (2005)', file: 'Web backup file/abateinstitutions.com/pages/13-about.html' },
  neet: { needle: 'is not mandatory for admission to most optometry courses', live: 'https://abateinstitutions.com/coimbatore/', label: 'No NEET for Optometry — Coimbatore FAQ', file: 'Web backup file/abateinstitutions.com/pages/11-coimbatore.html' },
};

const CDN_HOSTS = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'unpkg.com'];

function resolveVaultPath(sourcePath, rel) {
  const clean = decodeURIComponent(rel.split('#')[0].split('?')[0]);
  const folder = sourcePath && sourcePath.includes('/')
    ? sourcePath.slice(0, sourcePath.lastIndexOf('/'))
    : '';
  const parts = folder ? folder.split('/') : [];
  for (const seg of clean.split('/')) {
    if (seg === '..') parts.pop();
    else if (seg && seg !== '.') parts.push(seg);
  }
  return parts.join('/');
}

function claimFromUrl(src) {
  const m = decodeURIComponent(src).match(/claim=([a-z]+)/i);
  return m ? m[1].toLowerCase() : '';
}

// Encoded app:// URL for a vault file. getResourcePath already encodes
// (e.g. "Web backup file" -> "Web%20backup%20file"); never hand-build raw paths.
function resourceUrl(app, vaultPath) {
  try {
    const r = app.vault.adapter.getResourcePath(vaultPath);
    if (r) return r;
  } catch (e) { /* fall through */ }
  return 'app://obsidian.md/' + vaultPath.split('/').map(encodeURIComponent).join('/');
}

function safeDecode(s) {
  try { return decodeURIComponent(s); } catch (e) { return s; }
}

// Resolve a URL found in a backup page to {domain, sitePath} when it belongs
// to the backed-up site. Saved pages live in <domain>/pages/, but on the live
// site they sat at/near the root, so relatives resolve against the site root
// (../images/x -> images/x, /css/x -> css/x, images/x -> images/x).
// Returns null for external/non-site URLs.
function toSiteRef(rawUrl, domain) {
  const u = (rawUrl || '').trim();
  if (!u || u.startsWith('#') || /^(data|javascript|mailto|tel|blob):/i.test(u)) return null;
  if (u.startsWith('//')) return toSiteRef('https:' + u, domain);
  const abs = u.match(/^https?:\/\/([^/]+)(\/.*)?$/i);
  if (abs) {
    const host = abs[1].toLowerCase();
    const path = safeDecode((abs[2] || '/').split('?')[0].split('#')[0]).replace(/^\/+/, '');
    if (host === domain) return { kind: 'own', sitePath: path.replace(/\/{2,}/g, '/') };
    if (CDN_HOSTS.includes(host)) return { kind: 'cdn', host: host, sitePath: path };
    return null;
  }
  const noQuery = u.split('#')[0];
  const pathOnly = noQuery.split('?')[0];
  if (pathOnly.startsWith('/')) {
    return { kind: 'own', sitePath: pathOnly.replace(/^\/+/, '') };
  }
  const parts = [];
  for (const seg of pathOnly.split('/')) {
    if (seg === '..') parts.pop();
    else if (seg && seg !== '.') parts.push(seg);
  }
  return { kind: 'own', sitePath: safeDecode(parts.join('/')) };
}

// Rewrite one asset URL: local mirror (app://) if the file exists in the
// vault, else the live https URL so it still loads when online.
function makeAssetRewriter(app, domainFolder, domain) {
  return function rewriteAsset(rawUrl) {
    const u = (rawUrl || '').trim();
    if (!u) return rawUrl;
    const ref = toSiteRef(u, domain);
    if (!ref) return rawUrl;
    const localPath = ref.kind === 'cdn'
      ? domainFolder + '/vendor/' + ref.host + '/' + ref.sitePath
      : domainFolder + '/' + ref.sitePath;
    if (app.vault.getAbstractFileByPath(localPath)) {
      return resourceUrl(app, localPath);
    }
    if (/^https?:\/\//i.test(u)) return rawUrl;
    const q = u.includes('?') ? '?' + u.split('?').slice(1).join('?').split('#')[0] : '';
    return 'https://' + domain + '/' + ref.sitePath.split('/').map(encodeURIComponent).join('/') + q;
  };
}

// In-memory only: point every asset at its local mirror (or live URL),
// add an encoded <base>, and inject highlight+scroll. Files on disk in
// Web backup file/<domain>/pages/ are never modified.
function withBaseAndClaim(app, html, vaultPath, claimKey) {
  let out = html;
  const parts = (vaultPath || '').split('/');
  const domainFolder = parts.length >= 2 && parts[0] === 'Web backup file'
    ? parts[0] + '/' + parts[1]
    : parts.slice(0, -1).join('/');
  const domain = domainFolder.split('/').pop();
  const rewriteAsset = makeAssetRewriter(app, domainFolder, domain);

  // Quote-aware attribute value capture: filenames may contain apostrophes
  // (e.g. Sujith's-Journey...jpg), so "..." values must allow ' and vice versa.
  const attrRe = (nameAlt) => new RegExp('(\\b(?:' + nameAlt + ')\\s*=\\s*)(?:"([^"]*)"|\'([^\']*)\')', 'gi');
  const attrVal = (dq, sq) => (dq !== undefined ? { q: '"', u: dq } : { q: "'", u: sq });

  // src / data-src / poster (img, script, source, iframe-less assets)
  out = out.replace(attrRe('src|data-src|poster'), (m, pre, dq, sq) => {
    const v = attrVal(dq, sq);
    return pre + v.q + rewriteAsset(v.u) + v.q;
  });

  // <link href> stylesheets / icons
  out = out.replace(new RegExp('(<link\\b[^>]*?\\bhref\\s*=\\s*)(?:"([^"]*)"|\'([^\']*)\')', 'gi'), (m, pre, dq, sq) => {
    const v = attrVal(dq, sq);
    return pre + v.q + rewriteAsset(v.u) + v.q;
  });

  // srcset candidates: "url 1x, url 2x"
  out = out.replace(attrRe('srcset'), (m, pre, dq, sq) => {
    const v = attrVal(dq, sq);
    const val = v.u.split(',').map((cand) => {
      const bits = cand.trim().split(/\s+/).filter(Boolean);
      if (!bits.length) return cand;
      bits[0] = rewriteAsset(bits[0]);
      return bits.join(' ');
    }).join(', ');
    return pre + v.q + val + v.q;
  });

  // url(...) in inline styles and <style> blocks
  out = out.replace(/\burl\(\s*(?:"([^"]*)"|'([^']*)'|([^)"'\s]+))\s*\)/gi, (m, dq, sq, bare) => {
    if (dq !== undefined) return 'url("' + rewriteAsset(dq) + '")';
    if (sq !== undefined) return "url('" + rewriteAsset(sq) + "')";
    return 'url(' + rewriteAsset(bare) + ')';
  });

  // <a href>: downloaded files (e.g. brochure PDFs) open locally; page
  // links go to the live site with a clean absolute URL.
  out = out.replace(new RegExp('(<a\\b[^>]*?\\bhref\\s*=\\s*)(?:"([^"]*)"|\'([^\']*)\')', 'gi'), (m, pre, dq, sq) => {
    const v = attrVal(dq, sq);
    const u = v.u;
    const ref = toSiteRef(u, domain);
    if (!ref || ref.kind !== 'own') return m;
    const rewritten = rewriteAsset(u);
    if (rewritten.startsWith('app://')) return pre + v.q + rewritten + v.q;
    if (/^https?:\/\//i.test(u)) return m;
    return pre + v.q + rewritten + v.q;
  });

  // Encoded <base> for any relative URL left untouched.
  const pageFolder = parts.slice(0, -1).join('/');
  const baseHref = pageFolder ? resourceUrl(app, pageFolder + '/') : '';
  if (baseHref) {
    const cleanBase = baseHref.endsWith('/') ? baseHref : baseHref + '/';
    if (/<head(\s[^>]*)?>/i.test(out)) {
      out = out.replace(/<head(\s[^>]*)?>/i, '<head><base href="' + cleanBase + '">');
    } else {
      out = '<base href="' + cleanBase + '">' + out;
    }
  }

  const needle = claimKey && CLAIMS[claimKey] ? CLAIMS[claimKey].needle : '';
  const inject =
    '<style>#modalEnquired,.modal-backdrop{display:none!important}</style>' +
    '<script>(function(){' +
    'function lazyFix(){ var imgs=document.querySelectorAll("img[data-src]");' +
    ' for(var i=0;i<imgs.length;i++){ if(!imgs[i].getAttribute("src")) imgs[i].setAttribute("src", imgs[i].getAttribute("data-src")); } }' +
    'var needle=' + JSON.stringify(needle) + ';' +
    'function go(){ lazyFix(); if(!needle) return;' +
    ' var nodes=document.querySelectorAll("p,li,div,span,h1,h2,h3,label"); var matches=[];' +
    ' for(var i=0;i<nodes.length;i++){ var c=nodes[i]; if(c.innerText && c.innerText.indexOf(needle)!==-1) matches.push(c); }' +
    ' if(!matches.length) return;' +
    ' matches.sort(function(a,b){return a.innerText.length-b.innerText.length;});' +
    ' var el=matches[0];' +
    ' var faqBox = el.closest ? el.closest(".faq-box") : null;' +
    ' if(faqBox){ var inp=faqBox.querySelector("input[type=checkbox]"); if(inp) inp.checked=true;' +
    '   var fc=faqBox.querySelector(".faq-content"); if(fc) fc.style.setProperty("display","block","important");' +
    '   var fp=faqBox.querySelector(".faq-content p"); if(fp) el=fp; }' +
    ' el.id="claim";' +
    ' el.style.setProperty("background","#ffeb3b","important");' +
    ' el.style.setProperty("border","2px solid #e65100","important");' +
    ' el.style.setProperty("border-radius","6px","important");' +
    ' el.style.setProperty("padding","4px 8px","important");' +
    ' el.scrollIntoView({behavior:"smooth",block:"center"}); }' +
    ' window.addEventListener("load",function(){go();setTimeout(go,600);setTimeout(go,1400);});' +
    '})();</scr' + 'ipt>';
  if (/<\/body>/i.test(out)) {
    const idx = out.toLowerCase().lastIndexOf('</body>');
    out = out.slice(0, idx) + inject + out.slice(idx);
  } else {
    out += inject;
  }
  return out;
}

async function loadIntoIframe(app, iframeEl, vaultPath, claimKey) {
  const file = app.vault.getAbstractFileByPath(vaultPath);
  if (!file) {
    iframeEl.title = 'File not found: ' + vaultPath;
    return false;
  }
  const html = await app.vault.cachedRead(file);
  iframeEl.removeAttribute('src');
  iframeEl.srcdoc = withBaseAndClaim(app, html, vaultPath, claimKey || '');
  iframeEl.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-forms');
  iframeEl.classList.add('abate-embed-frame');
  return true;
}

class AbateEmbedView extends ItemView {
  constructor(leaf) {
    super(leaf);
    this.plugin = null;
  }
  getViewType() { return VIEW_TYPE; }
  getDisplayText() { return 'ABATE Embed Viewer'; }
  getIcon() { return 'globe'; }

  async onOpen() {
    if (!this.app && this.plugin && this.plugin.app) this.app = this.plugin.app;
    const app = this.app;
    if (!app || !app.vault) return;
    const root = this.contentEl || (this.containerEl && this.containerEl.children && this.containerEl.children[1]);
    if (!root) return;
    root.empty();
    if (root.addClass) root.addClass('abate-viewer');

    root.createEl('h2', { text: 'ABATE — Search Information & Web Backup' });
    root.createEl('p', {
      text: 'All masters live in Master/. Notes live in Search Information/. Real page copies live in Web backup file/<domain>/pages/ (css/, images/, js/ and vendor/ mirrors beside them) and are rendered here directly (highlight injected in-memory only — files on disk stay untouched).'
    });

    const files = app.vault.getFiles();
    const counts = {};
    let totalPages = 0;
    for (const f of files) {
      const parts = f.path.split('/');
      if (parts[0] === 'Web backup file' && parts[2] === 'pages' && f.extension === 'html') {
        counts[parts[1]] = (counts[parts[1]] || 0) + 1;
        totalPages++;
      }
    }
    const chipRow = root.createDiv({ cls: 'abate-counts' });
    chipRow.createSpan({ cls: 'abate-count-chip', text: 'Total backup pages: ' + totalPages });
    for (const d of Object.keys(counts).sort()) {
      chipRow.createSpan({ cls: 'abate-count-chip', text: d + ': ' + counts[d] });
    }

    const previewHost = root.createDiv();
    const previewTitle = previewHost.createEl('h3', { text: 'Rendered preview' });
    const previewFrame = previewHost.createEl('iframe', { cls: 'abate-preview' });
    previewFrame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-forms');
    previewTitle.setText('Pick a claim below to preview its real backup page rendered here, jumped to the highlighted claim.');

    const openMd = async (path) => {
      const f = app.vault.getAbstractFileByPath(path);
      if (f) await app.workspace.getLeaf(true).openFile(f);
      else new Notice('Not found: ' + path);
    };
    const previewClaim = async (key) => {
      const c = CLAIMS[key];
      previewTitle.setText(c.label);
      await loadIntoIframe(app, previewFrame, c.file, key);
    };

    const section = (heading, items, onPick) => {
      if (!items.length) return;
      root.createEl('h3', { text: heading });
      const list = root.createDiv({ cls: 'abate-list' });
      for (const it of items) {
        const btn = list.createEl('button', { cls: 'abate-item', text: it.label });
        btn.addEventListener('click', () => onPick(it));
      }
    };

    const byPath = (a, b) => a.path.localeCompare(b.path);
    section('Masters (Master/)',
      files.filter(f => f.path.startsWith('Master/')).sort(byPath)
        .map(f => ({ label: f.basename, path: f.path })), (it) => openMd(it.path));
    section('Search Information notes',
      files.filter(f => f.path.startsWith('Search Information/')).sort(byPath)
        .map(f => ({ label: f.basename, path: f.path })), (it) => openMd(it.path));
    section('Claimed sections — real backup pages (click to preview highlighted)',
      Object.keys(CLAIMS).map(k => ({ label: CLAIMS[k].label, key: k })), (it) => previewClaim(it.key));
    section('Web backup indexes',
      files.filter(f => f.basename.startsWith('Domain Index') || f.basename === 'Master Web Backup').sort(byPath)
        .map(f => ({ label: f.basename, path: f.path })), (it) => openMd(it.path));
  }

  async onClose() {
    const root = this.contentEl || (this.containerEl && this.containerEl.children && this.containerEl.children[1]);
    if (root && root.empty) root.empty();
  }
}

class AbateEmbedViewerPlugin extends Plugin {
  async onload() {
    const safe = (name, fn) => {
      try { fn(); } catch (e) { console.error('[ABATE Embed Viewer] ' + name + ' failed:', e); }
    };

    safe('registerView', () => {
      this.registerView(VIEW_TYPE, (leaf) => {
        const view = new AbateEmbedView(leaf);
        view.plugin = this;
        view.app = this.app;
        return view;
      });
    });

    safe('postProcessor', () => {
      if (typeof this.registerMarkdownPostProcessor !== 'function') return;
      this.registerMarkdownPostProcessor(async (el, ctx) => {
        try {
          const iframes = Array.from(el.querySelectorAll('iframe'));
          for (const fr of iframes) {
            const src = fr.getAttribute('src') || '';
            if (!src || /^https?:\/\//i.test(src)) continue;
            const resolved = resolveVaultPath((ctx && ctx.sourcePath) || '', src);
            if (resolved) await loadIntoIframe(this.app, fr, resolved, claimFromUrl(src));
          }
          el.querySelectorAll('p').forEach((p) => {
            if (!p.textContent.trim().startsWith('Buttons:')) return;
            const anchors = Array.from(p.querySelectorAll('a'));
            if (!anchors.length) return;
            const row = document.createElement('div');
            row.className = 'abate-btn-row';
            const label = document.createElement('span');
            label.className = 'abate-btn-label';
            label.textContent = 'Buttons:';
            row.appendChild(label);
            anchors.forEach((a, i) => {
              a.classList.add('abate-btn');
              a.classList.add(i === 0 ? 'abate-btn-primary' : i === 1 ? 'abate-btn-backup' : 'abate-btn-ghost');
              const href = a.getAttribute('href') || '';
              if (/^https?:\/\//i.test(href)) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
              row.appendChild(a);
            });
            p.replaceChildren(row);
          });
        } catch (e) {
          console.error('[ABATE Embed Viewer] post-processor error:', e);
        }
      });
    });

    safe('codeBlockProcessors', () => {
      if (typeof this.registerMarkdownCodeBlockProcessor !== 'function') return;
      const embedHandler = async (source, el, ctx) => {
        try {
          const rel = (source || '').trim().split('\n')[0].trim();
          if (!rel) return;
          const fr = document.createElement('iframe');
          const resolved = resolveVaultPath((ctx && ctx.sourcePath) || '', rel);
          el.appendChild(fr);
          if (resolved) await loadIntoIframe(this.app, fr, resolved, claimFromUrl(rel));
        } catch (e) {
          console.error('[ABATE Embed Viewer] code-block error:', e);
        }
      };
      this.registerMarkdownCodeBlockProcessor('embed-page', embedHandler);
      this.registerMarkdownCodeBlockProcessor('web-embed', embedHandler);
    });

    safe('ribbon', () => {
      this.addRibbonIcon('globe', 'ABATE Embed Viewer', () => this.activateView());
    });

    safe('commands', () => {
      this.addCommand({
        id: 'open-abate-viewer',
        name: 'Open ABATE Embed Viewer',
        callback: () => this.activateView()
      });
      this.addCommand({
        id: 'open-search-info-master',
        name: 'Open Search Info Master',
        callback: async () => {
          const f = this.app.vault.getAbstractFileByPath('Master/Search Info Master.md');
          if (f) await this.app.workspace.getLeaf(true).openFile(f);
        }
      });
      this.addCommand({
        id: 'open-master-web-backup',
        name: 'Open Master Web Backup',
        callback: async () => {
          const f = this.app.vault.getAbstractFileByPath('Master/Master Web Backup.md');
          if (f) await this.app.workspace.getLeaf(true).openFile(f);
        }
      });
    });
  }

  async activateView() {
    try {
      const leaves = typeof this.app.workspace.getLeavesOfType === 'function'
        ? this.app.workspace.getLeavesOfType(VIEW_TYPE) : [];
      let leaf = leaves[0];
      if (!leaf) {
        leaf = this.app.workspace.getLeaf('tab');
        await leaf.setViewState({ type: VIEW_TYPE, active: true });
      }
      this.app.workspace.revealLeaf(leaf);
    } catch (e) {
      console.error('[ABATE Embed Viewer] activateView failed:', e);
      new Notice('ABATE Embed Viewer failed to open — see console (Ctrl+Shift+I).');
    }
  }
}

module.exports = AbateEmbedViewerPlugin;
