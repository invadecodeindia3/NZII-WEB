/* NZII OPEN CALLS: content from Sanity (project bz23ff6t, the document "Open Calls site" in Sanity Studio).
   Loaded after calls.js and before the page's own script, which waits for window.NZII_CMS_READY.

   - the round and its calls replace window.NZII_OPEN_CALLS (calls.js) when Sanity has calls;
   - every element marked data-cms="openCalls.…" takes its text from Sanity (data-cms-rich: with links and
     formatting), every data-cms-img picture its file;
   - window.NZII_OC_WORDS holds the labels the script writes (W('openCalls.labels.…', 'default')),
     window.NZII_OC_FAQS the FAQs.
   Whatever Sanity leaves empty, or when Sanity cannot be reached, the page keeps what is written in it.
   The EOI form and its emails are not touched. A returning visitor gets the saved copy at once; a first visit
   waits for Sanity for up to WAIT ms. */
(function () {
  var PROJECT = 'bz23ff6t', DATASET = 'production';
  var API = 'https://' + PROJECT + '.apicdn.sanity.io/v2023-05-03/data/query/' + DATASET;
  // this site's document, with the main site's colours (Whole site → Colours and background)
  var QUERY = '*[_id=="page-openCalls"][0]{..., "siteColours": *[_id=="page-site"][0].colours}';
  // colour → CSS variables and the design's own value (the same as src/v4/cms/themeFields.js)
  var COLOURS = {
    brand: { teal: [['--teal'], '#2b9d8f'], tealDark: [['--teal-dark', '--accent'], '#207d72'], coral: [['--coral'], '#e76f51'], lime: [['--lime'], '#a7c957'], pink: [['--pink'], '#f28482'], navy: [['--navy'], '#1d3658'] },
    lightMode: { background: [['--bg', '--cream'], '#fffcf6'], cards: [['--surface'], '#ffffff'], text: [['--ink'], '#1d3658'], textSoft: [['--ink-2'], '#55657a'], lines: [['--line'], '#e6e3da'], buttons: [['--btn-bg'], '#1d3658'], footerBackground: [['--ft-bg'], '#fffcf6'] },
    darkMode: { darkBackground: [['--bg'], '#14243a'], darkCards: [['--surface'], '#1a2e48'], darkText: [['--ink'], '#fffcf6'], darkTextSoft: [['--ink-2'], '#b3c0d0'], darkLines: [['--line'], '#2b4363'] }
  };
  var KEY = 'nzii-oc-cms-v1', WAIT = 1500;
  // the main site's address ('/v4/' here; the IIT Delhi build, where the site is at the root, makes it '/')
  var ROOT = '/v4/';
  var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function longDate(s) { var p = String(s).slice(0, 10).split('-'); return (+p[2]) + ' ' + MONTHS[p[1] - 1] + ' ' + p[0]; }
  function filled(v) { return typeof v === 'string' ? v.trim() !== '' : v != null; }

  // a link written in Sanity: a page of the main site ('/who-we-are') gets the site's address; the rest stays
  function href(h) {
    if (typeof h !== 'string' || !h) return '#';
    if (/^(https?:|mailto:|tel:|#|\/\/)/.test(h) || /^\/(open-calls|assets)\//.test(h)) return h;
    return ROOT + h.replace(/^\/v4(?=\/|$|#)/, '').replace(/^\//, '');
  }
  function fileUrl(f, fallback) {
    if (!f || !f.asset || !f.asset._ref) return fallback;
    if (f.local && f.seed === f.asset._ref) return f.local;
    var m = /^file-([a-f0-9]+)-(\w+)$/.exec(f.asset._ref);
    return m ? 'https://cdn.sanity.io/files/' + PROJECT + '/' + DATASET + '/' + m[1] + '.' + m[2] : fallback;
  }
  function imageUrl(v) {
    if (!v || !v.asset || !v.asset._ref) return null;
    if (v.local && v.seed === v.asset._ref) return null; // still the site's own picture
    var m = /^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/.exec(v.asset._ref);
    if (!m) return null;
    var u = 'https://cdn.sanity.io/images/' + PROJECT + '/' + DATASET + '/' + m[1] + '-' + m[2] + '.' + m[3];
    return m[3] === 'svg' ? u : u + '?auto=format&fit=max&w=1600';
  }

  // Sanity's rich text (one or more blocks) as the page's HTML
  function richHTML(blocks, inline) {
    return (blocks || []).filter(function (b) { return b && b._type === 'block'; }).map(function (b) {
      var defs = {};
      (b.markDefs || []).forEach(function (d) { defs[d._key] = d; });
      var html = (b.children || []).map(function (c) {
        var t = esc(c.text || '').replace(/\n/g, '<br>');
        (c.marks || []).forEach(function (m) {
          if (m === 'strong') t = '<b>' + t + '</b>';
          else if (m === 'em') t = '<em>' + t + '</em>';
          else if (m === 'teal') t = '<span class="teal">' + t + '</span>';
          else if (m === 'nowrap') t = '<span class="nb">' + t + '</span>';
          else if (defs[m] && defs[m].href) {
            var h = href(defs[m].href), out = defs[m].newTab || /^https?:/.test(h);
            t = '<a class="link"' + (h === '#apply' ? ' data-eoiform' : '') + ' href="' + esc(h) + '"' + (out ? ' target="_blank" rel="noopener"' : '') + '>' + t + '</a>';
          }
        });
        return t;
      }).join('');
      return inline ? html : '<p>' + html + '</p>';
    }).join(inline ? ' ' : '');
  }

  function docOf(d) {
    if (!d) return null;
    var url = fileUrl(d.file, d.url);
    return url ? { url: url, pages: d.pages, kb: d.kb } : null;
  }
  // the round in Sanity, as calls.js writes it (a scope item { title, text, subItems } becomes [title, text, [[…]]])
  function roundOf(r) {
    if (!r || !r.calls || !r.calls.length) return null;
    return {
      round: r.name, deadline: r.deadline || null, decision: r.decision || null, eoi: r.eoi || null,
      commonDoc: docOf(r.commonDoc), guidelinesDoc: docOf(r.guidelinesDoc),
      collaboration: r.collaboration, howToApply: r.howToApply,
      calls: r.calls.map(function (c) {
        var o = {};
        for (var k in c) if (k.charAt(0) !== '_') o[k] = c[k];
        if (c.scope) o.scope = c.scope.map(function (s) {
          var x = [s.title, s.text];
          if (s.subItems && s.subItems.length) x.push(s.subItems.map(function (y) { return [y.title, y.text]; }));
          return x;
        });
        o.doc = docOf(c.doc);
        ['about', 'scopeIntro', 'scopeOutro', 'delivIntro', 'deliverables', 'delivOutro', 'expertiseIntro', 'expertise', 'expertiseOutro', 'eoiIntro', 'eoi'].forEach(function (k) {
          if (c[k] !== undefined && !Array.isArray(c[k])) o[k] = [];
        });
        o.deliverables = o.deliverables || [];
        o.expertise = o.expertise || [];
        return o;
      }),
    };
  }

  // every value in the document, by its key: 'openCalls.home.hwCalls.heading1' → value
  function flatten(o, prefix, out) {
    for (var k in o) {
      if (k.charAt(0) === '_' || (prefix === 'openCalls' && (k === 'round' || k === 'siteColours')) || (prefix === 'openCalls.faqs' && k === 'groups')) continue;
      var v = o[k], p = prefix + '.' + k;
      if (v && typeof v === 'object' && !Array.isArray(v) && !v.asset) flatten(v, p, out);
      else out[p] = v;
    }
    return out;
  }

  function decorative(n) {
    return n.nodeType === 1 && (n.getAttribute('aria-hidden') === 'true' || n.classList.contains('sr-only') || n.tagName.toLowerCase() === 'svg');
  }
  function setPlain(el, text) {
    var first = true;
    [].slice.call(el.childNodes).forEach(function (n) {
      if (n.nodeType !== 3 || !/\S/.test(n.nodeValue)) return;
      if (first) {
        var m = /^(\s*)[\s\S]*?(\s*)$/.exec(n.nodeValue);
        n.nodeValue = m[1] + text + m[2];
        first = false;
      } else n.nodeValue = '';
    });
  }
  function setRich(el, blocks) {
    var keep = [].slice.call(el.childNodes).filter(decorative);
    el.innerHTML = richHTML(blocks, true);
    keep.forEach(function (n) { el.appendChild(n); });
  }

  function applyColours(c) {
    if (!c) return;
    var css = { brand: '', lightMode: '', darkMode: '' };
    for (var g in COLOURS) for (var k in COLOURS[g]) {
      var v = c[g] && c[g][k], d = COLOURS[g][k][1];
      if (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) && v.toLowerCase() !== d) css[g] += COLOURS[g][k][0].map(function (n) { return n + ':' + v; }).join(';') + ';';
    }
    var out = (css.brand ? 'html:root{' + css.brand + '}' : '') +
      (css.lightMode ? 'html:not([data-mode="dark"]):root{' + css.lightMode + '}' : '') +
      (css.darkMode ? 'html[data-mode="dark"]:root{' + css.darkMode + '}' : '');
    if (!out) return;
    var st = document.createElement('style');
    st.setAttribute('data-cms-theme', '');
    st.textContent = out;
    document.head.appendChild(st);
  }

  function apply(doc) {
    if (!doc) return;
    applyColours(doc.siteColours);
    var r = roundOf(doc.round);
    if (r) window.NZII_OPEN_CALLS = r;
    var words = flatten(doc, 'openCalls', {});
    var labels = {};
    for (var k in words) if (typeof words[k] === 'string') labels[k] = words[k];
    window.NZII_OC_WORDS = labels;

    var groups = doc.faqs && doc.faqs.groups;
    if (groups && groups.length) {
      var dec = (r || window.NZII_OPEN_CALLS || {}).decision;
      window.NZII_OC_FAQS = groups.map(function (g) {
        return [g.title || '', (g.questions || []).map(function (q) {
          return [q.question || '', '', richHTML(q.answer, true).replace('{shortlisting date}', dec ? longDate(dec) : 'a date to be confirmed')];
        })];
      });
    }

    document.querySelectorAll('[data-cms]').forEach(function (el) {
      var v = words[el.getAttribute('data-cms')];
      if (el.hasAttribute('data-cms-rich')) { if (Array.isArray(v) && v.length) setRich(el, v); }
      else if (filled(v) && typeof v === 'string') setPlain(el, v);
    });
    // the titles of the document cards, which the page's script draws from data-label
    document.querySelectorAll('[data-cms-label]').forEach(function (el) {
      var v = words[el.getAttribute('data-cms-label')];
      if (filled(v) && typeof v === 'string') el.setAttribute('data-label', v);
    });
    document.querySelectorAll('[data-cms-img]').forEach(function (img) {
      var v = words[img.getAttribute('data-cms-img')], u = imageUrl(v);
      if (u) { img.removeAttribute('srcset'); img.src = u; }
      if (v && typeof v.alt === 'string' && v.alt.trim()) img.alt = v.alt;
    });
  }

  var cached = null;
  try { cached = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { /* storage off */ }

  window.NZII_CMS_READY = new Promise(function (resolve) {
    var done = false;
    function finish(doc) {
      if (done) return;
      done = true;
      try { apply(doc); } catch (e) { /* a bad value in Sanity: keep the page's own content */ }
      resolve();
    }
    if (cached) finish(cached);
    else setTimeout(function () { finish(null); }, WAIT);
    if (!window.fetch) { finish(null); return; }
    fetch(API + '?query=' + encodeURIComponent(QUERY))
      .then(function (res) { return res.ok ? res.json() : Promise.reject(res.status); })
      .then(function (j) {
        var doc = j && j.result ? j.result : null, text = JSON.stringify(doc);
        var changed = text !== JSON.stringify(cached);
        try { localStorage.setItem(KEY, text); } catch (e) { /* storage full or off */ }
        // the saved copy was shown and Sanity has changed since: show the new content (once per visit)
        if (done && cached && changed) {
          var again = false;
          try { again = sessionStorage.getItem('nzii-oc-cms-reloaded') === '1'; sessionStorage.setItem('nzii-oc-cms-reloaded', '1'); } catch (e) { again = true; }
          if (!again) location.reload();
          return;
        }
        finish(doc);
      })
      .catch(function () { finish(null); });
  });
})();
