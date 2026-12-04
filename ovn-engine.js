/* ==========================================================================
   ovn-engine.js — Unified Ogden Valley News Feed, Reader, Flipbook & Events
   Host via GitHub Pages: https://apollux57.github.io/ovn-content/ovn-engine.js
   ========================================================================== */
(function() {
  'use strict';

  var REPO_BASE = 'https://raw.githubusercontent.com/apollux57/ovn-content/main/';
  var EMAILJS_PUBLIC_KEY = '5iNU30CA3HTnNuwdd';
  var EMAILJS_SERVICE_ID = 'service_mig1p94';
  var EMAILJS_TEMPLATE_ID = 'template_97wixfi';
  var DEFAULT_PAGE_SIZE = 10;
  var EVENTS_SCROLL_OFFSET = 190;

  var SECTIONS = {
    articles: {
      file: 'ovn-articles.json',
      hashPrefix: 'article:',
      defaultHomeMax: 5,
      legacyMaxVar: 'OVN_ARTICLES_MAX_ITEMS',
      homeHasSearch: false,
      portrait: false,
      signoff: false,
      flipbook: false,
      isObituary: false,
      trackArchive: 'Newspaper Archive Page',
      trackHome: 'Newspaper Home Page',
      loading: 'Loading Articles...',
      empty: 'No articles available at this time.',
      error: 'No articles available right now.',
      nounPlural: 'articles',
      nounSingular: 'Article',
      backArchive: 'Back to All Articles',
      searchPlaceholder: 'Search articles by headline, author, or keyword...',
      emailSubjectPrefix: '',
      emailIntro: 'shared an article with you from The Ogden Valley News:'
    },
    featured: {
      file: 'ovn-featured.json',
      hashPrefix: 'featured:',
      defaultHomeMax: 3,
      legacyMaxVar: 'OVN_FEATURED_MAX_ITEMS',
      portrait: false,
      signoff: false,
      flipbook: false,
      isObituary: false,
      trackArchive: 'Featured Archive Page',
      trackHome: 'Featured Home Page',
      loading: 'Loading Featured Articles...',
      empty: 'No featured articles available at this time.',
      error: 'No featured articles available right now.',
      nounPlural: 'featured articles',
      nounSingular: 'Featured Article',
      backArchive: 'Back to All Featured Articles',
      searchPlaceholder: 'Search featured articles by headline, author, or keyword...',
      emailSubjectPrefix: '',
      emailIntro: 'shared a featured article with you from The Ogden Valley News:'
    },
    council: {
      file: 'ovn-councilcorner.json',
      hashPrefix: 'council:',
      defaultHomeMax: 1,
      legacyMaxVar: 'OVN_COUNCIL_MAX_ITEMS',
      portrait: true,
      signoff: true,
      flipbook: false,
      isObituary: false,
      trackArchive: 'Council Archive Page',
      trackHome: 'Council Home Page',
      loading: 'Loading Council Corner...',
      empty: 'No Council Corner updates available at this time.',
      error: 'No Council Corner updates available right now.',
      nounPlural: 'updates',
      nounSingular: 'Council Corner',
      backArchive: 'Back to All Updates',
      searchPlaceholder: 'Search updates by headline, date, or keyword...',
      emailSubjectPrefix: 'Council Corner: ',
      emailIntro: 'shared a Council Corner update with you from The Ogden Valley News:'
    },
    mayor: {
      file: 'ovn-mayorsmessage.json',
      hashPrefix: 'mayor:',
      defaultHomeMax: 1,
      legacyMaxVar: 'OVN_MAYOR_MAX_ITEMS',
      portrait: true,
      signoff: true,
      flipbook: false,
      isObituary: false,
      trackArchive: 'Mayor Archive Page',
      trackHome: 'Mayor Home Page',
      loading: "Loading Mayor's Messages...",
      empty: "No Mayor's Messages available at this time.",
      error: "No Mayor's Messages available right now.",
      nounPlural: 'messages',
      nounSingular: "Mayor's Message",
      backArchive: 'Back to All Messages',
      searchPlaceholder: 'Search messages by headline, date, or keyword...',
      emailSubjectPrefix: "Mayor's Message: ",
      emailIntro: "shared a Mayor's Message with you from The Ogden Valley News:"
    },
    hmayor: {
      file: 'ovn-huntsvillemayor.json',
      hashPrefix: 'hmayor:',
      defaultHomeMax: 1,
      legacyMaxVar: 'OVN_HMAYOR_MAX_ITEMS',
      portrait: true,
      signoff: true,
      flipbook: false,
      isObituary: false,
      trackArchive: 'Huntsville Mayor Archive Page',
      trackHome: 'Huntsville Mayor Home Page',
      loading: "Loading Huntsville Mayor's Messages...",
      empty: "No Huntsville Mayor's Messages available at this time.",
      error: "No Huntsville Mayor's Messages available right now.",
      nounPlural: 'messages',
      nounSingular: "Huntsville Mayor's Message",
      backArchive: 'Back to All Messages',
      searchPlaceholder: 'Search messages by headline, date, or keyword...',
      emailSubjectPrefix: "Huntsville Mayor's Message: ",
      emailIntro: "shared a Huntsville Mayor's Message with you from The Ogden Valley News:"
    },
    ovcgen: {
      file: 'ovn-ovcgeneral.json',
      hashPrefix: 'ovcgen:',
      defaultHomeMax: 3,
      legacyMaxVar: 'OVN_OVCGEN_MAX_ITEMS',
      portrait: true,
      signoff: true,
      flipbook: false,
      isObituary: false,
      trackArchive: 'OVC General Archive Page',
      trackHome: 'OVC General Home Page',
      loading: 'Loading General Information...',
      empty: 'No General Information articles available at this time.',
      error: 'No General Information articles available right now.',
      nounPlural: 'articles',
      nounSingular: 'Ogden Valley City',
      backArchive: 'Back to All Articles',
      searchPlaceholder: 'Search articles by headline, date, or keyword...',
      emailSubjectPrefix: 'Ogden Valley City: ',
      emailIntro: 'shared an Ogden Valley City article with you from The Ogden Valley News:'
    },
    county: {
      file: 'ovn-county.json',
      hashPrefix: 'county:',
      defaultHomeMax: 3,
      legacyMaxVar: 'OVN_COUNTY_MAX_ITEMS',
      portrait: true,
      signoff: true,
      flipbook: false,
      isObituary: false,
      trackArchive: 'County Archive Page',
      trackHome: 'County Home Page',
      loading: 'Loading County News...',
      empty: 'No County articles available at this time.',
      error: 'No County articles available right now.',
      nounPlural: 'articles',
      nounSingular: 'County Article',
      backArchive: 'Back to All County Articles',
      searchPlaceholder: 'Search county articles by headline, date, or keyword...',
      emailSubjectPrefix: 'County News: ',
      emailIntro: 'shared a County News article with you from The Ogden Valley News:'
    },
    state: {
      file: 'ovn-state.json',
      hashPrefix: 'state:',
      defaultHomeMax: 3,
      legacyMaxVar: 'OVN_STATE_MAX_ITEMS',
      portrait: true,
      signoff: true,
      flipbook: false,
      isObituary: false,
      trackArchive: 'State Archive Page',
      trackHome: 'State Home Page',
      loading: 'Loading State News...',
      empty: 'No State articles available at this time.',
      error: 'No State articles available right now.',
      nounPlural: 'articles',
      nounSingular: 'State Article',
      backArchive: 'Back to All State Articles',
      searchPlaceholder: 'Search state articles by headline, date, or keyword...',
      emailSubjectPrefix: 'State News: ',
      emailIntro: 'shared a State News article with you from The Ogden Valley News:'
    },
    nation: {
      file: 'ovn-nation.json',
      hashPrefix: 'nation:',
      defaultHomeMax: 3,
      legacyMaxVar: 'OVN_NATION_MAX_ITEMS',
      portrait: true,
      signoff: true,
      flipbook: false,
      isObituary: false,
      trackArchive: 'Nation Archive Page',
      trackHome: 'Nation Home Page',
      loading: 'Loading National News...',
      empty: 'No National articles available at this time.',
      error: 'No National articles available right now.',
      nounPlural: 'articles',
      nounSingular: 'National Article',
      backArchive: 'Back to All National Articles',
      searchPlaceholder: 'Search national articles by headline, date, or keyword...',
      emailSubjectPrefix: 'National News: ',
      emailIntro: 'shared a National News article with you from The Ogden Valley News:'
    },
    letters: {
      file: 'ovn-letters.json',
      hashPrefix: 'letter:',
      defaultHomeMax: 3,
      legacyMaxVar: 'OVN_LETTERS_MAX_ITEMS',
      portrait: true,
      signoff: true,
      flipbook: false,
      isObituary: false,
      trackArchive: 'Letters Archive Page',
      trackHome: 'Letters Home Page',
      loading: 'Loading Letters to the Editor...',
      empty: 'No Letters to the Editor available at this time.',
      error: 'No Letters to the Editor available right now.',
      nounPlural: 'letters',
      nounSingular: 'Letter to the Editor',
      backArchive: 'Back to All Letters',
      searchPlaceholder: 'Search letters by headline, author, or keyword...',
      emailSubjectPrefix: 'Letter to the Editor: ',
      emailIntro: 'shared a Letter to the Editor with you from The Ogden Valley News:'
    },
    commentaries: {
      file: 'ovn-commentaries.json',
      hashPrefix: 'commentary:',
      defaultHomeMax: 3,
      legacyMaxVar: 'OVN_COMMENTARIES_MAX_ITEMS',
      portrait: true,
      signoff: true,
      flipbook: false,
      isObituary: false,
      trackArchive: 'Commentaries Archive Page',
      trackHome: 'Commentaries Home Page',
      loading: 'Loading Guest Commentaries...',
      empty: 'No Guest Commentaries available at this time.',
      error: 'No Guest Commentaries available right now.',
      nounPlural: 'commentaries',
      nounSingular: 'Guest Commentary',
      backArchive: 'Back to All Commentaries',
      searchPlaceholder: 'Search commentaries by headline, author, or keyword...',
      emailSubjectPrefix: 'Guest Commentary: ',
      emailIntro: 'shared a Guest Commentary with you from The Ogden Valley News:'
    },
    editorials: {
      file: 'ovn-editorials.json',
      hashPrefix: 'editorial:',
      defaultHomeMax: 3,
      legacyMaxVar: 'OVN_EDITORIALS_MAX_ITEMS',
      portrait: true,
      signoff: true,
      flipbook: false,
      isObituary: false,
      trackArchive: 'Editorial Archive Page',
      trackHome: 'Editorial Home Page',
      loading: 'Loading Editorials...',
      empty: 'No Editorials available at this time.',
      error: 'No Editorials available right now.',
      nounPlural: 'editorials',
      nounSingular: 'Editorial',
      backArchive: 'Back to All Editorials',
      searchPlaceholder: 'Search editorials by headline, date, or keyword...',
      emailSubjectPrefix: 'Editorial: ',
      emailIntro: 'shared an Editorial with you from The Ogden Valley News:'
    },
    history: {
      file: 'ovn-history.json',
      hashPrefix: 'history:',
      defaultHomeMax: 3,
      legacyMaxVar: 'OVN_HISTORY_MAX_ITEMS',
      portrait: false,
      signoff: false,
      flipbook: true,
      isObituary: false,
      trackArchive: 'Historical Archive Page',
      trackHome: 'Historical Home Page',
      loading: 'Loading Historical Articles...',
      empty: 'No historical articles available at this time.',
      error: 'No historical articles available right now.',
      nounPlural: 'entries',
      nounSingular: 'Historical Article',
      backArchive: 'Back to All Historical Articles',
      searchPlaceholder: 'Search historical articles by title, source, or keyword...',
      emailSubjectPrefix: '',
      emailIntro: 'shared a historical article with you from The Ogden Valley News:'
    },
    obituaries: {
      file: 'ovn-obituaries.json',
      hashPrefix: 'obit:',
      defaultHomeMax: 3,
      legacyMaxVar: 'OVN_OBITS_MAX_ITEMS',
      portrait: true,
      signoff: false,
      flipbook: false,
      isObituary: true,
      trackArchive: 'Obituaries Archive Page',
      trackHome: 'Obituaries Home Page',
      loading: 'Loading Obituaries...',
      empty: 'No obituaries available at this time.',
      error: 'No obituaries available right now.',
      nounPlural: 'obituaries',
      nounSingular: 'Obituary',
      backArchive: 'Back to All Obituaries',
      searchPlaceholder: 'Search obituaries by name, hometown, or keyword...',
      emailSubjectPrefix: 'Obituary: ',
      emailIntro: 'shared an obituary with you from The Ogden Valley News:'
    },
    events: {
      file: 'ovn-events.json',
      kind: 'events',
      defaultHomeMax: 5,
      legacyMaxVar: 'OVN_EVENTS_MAX_ITEMS',
      loadingArchive: 'Loading Events...',
      loadingHome: 'Loading Upcoming Events...',
      emptyHome: 'No upcoming events at this time.',
      errorArchive: 'No events available right now.',
      errorHome: 'No upcoming events available right now.',
      searchPlaceholder: 'Search events by date, location, or keyword...'
    }
  };

  var ALL_PREFIXES = [];
  Object.keys(SECTIONS).forEach(function(k) {
    if (SECTIONS[k].hashPrefix) ALL_PREFIXES.push(SECTIONS[k].hashPrefix);
  });

  /* ---------- Shared Utilities ---------- */
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function linkify(str, includeBareDomains) {
    var tokens = [];
    function stash(htmlStr) {
      var id = '@@OVNLNK' + tokens.length + '@@';
      tokens.push(htmlStr);
      return id;
    }
    var escaped = escapeHtml(str);

    // 1. Markdown links: [Label](https://..., mailto:..., /page, #hash)
    escaped = escaped.replace(/\[([^\[\]\n]+?)\]\(([^\)\s]+)\)/g, function(m, label, rawHref) {
      var href = rawHref.replace(/&amp;/g, '&');
      var isExt = /^https?:\/\//i.test(href);
      var isSafe = isExt || /^mailto:/i.test(href) || href.charAt(0) === '/' || href.charAt(0) === '#';
      if (!isSafe) return m;
      var target = isExt ? ' target="_blank" rel="noopener noreferrer"' : '';
      return stash('<a href="' + escapeHtml(href) + '"' + target + ' style="color:#0056b3;text-decoration:underline;word-break:break-word;">' + label + '</a>');
    });

    // 2. Plain URLs, emails, and (for Events) bare domains like example.org
    if (includeBareDomains) {
      escaped = escaped.replace(
        /\b([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})\b|(https?:\/\/[^\s<]+?)([.,!?;:)\]]*(?=\s|$))|\b((?:www\.)?[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.(?:com|org|gov|edu|net|us)(?:\/[^\s<]*)?)([.,!?;:)\]]*(?=\s|$))/gi,
        function(match, email, url, urlPunct, domain, domPunct) {
          if (email) {
            return stash('<a href="mailto:' + email + '" style="color:#0056b3;text-decoration:underline;word-break:break-word;">' + email + '</a>');
          }
          if (url) {
            return stash('<a href="' + url + '" target="_blank" rel="noopener noreferrer" style="color:#0056b3;text-decoration:underline;word-break:break-word;">' + url + '</a>') + (urlPunct || '');
          }
          if (domain) {
            return stash('<a href="https://' + domain + '" target="_blank" rel="noopener noreferrer" style="color:#0056b3;text-decoration:underline;word-break:break-word;">' + domain + '</a>') + (domPunct || '');
          }
          return match;
        }
      );
    } else {
      escaped = escaped.replace(
        /(https?:\/\/[^\s<]+?)([.,!?;:)\]]*(?=\s|$))|\b([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})\b/g,
        function(match, url, punct, email) {
          if (url) {
            return stash('<a href="' + url + '" target="_blank" rel="noopener noreferrer" style="color:#0056b3;text-decoration:underline;word-break:break-word;">' + url + '</a>') + (punct || '');
          }
          return stash('<a href="mailto:' + email + '" style="color:#0056b3;text-decoration:underline;word-break:break-word;">' + email + '</a>');
        }
      );
    }

    // 3. Bold, Underline, Italic
    escaped = escaped.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
    escaped = escaped.replace(/__([^_\n]+?)__/g, '<u>$1</u>');
    escaped = escaped.replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');

    // 4. Restore stashed links
    return escaped.replace(/@@OVNLNK(\d+)@@/g, function(m, idx) {
      return tokens[parseInt(idx, 10)] || m;
    });
  }

  function parseTableRow(line) {
    var s = line.trim().replace(/^\|/, '').replace(/\|$/, '');
    var safe = s.replace(/\\\|/g, '@@OVNPIPE@@');
    return safe.split('|').map(function(c) {
      return c.replace(/@@OVNPIPE@@/g, '|').trim();
    });
  }

  function isTableSep(line) {
    return /^\|?[\s:\-|]+\|?$/.test(line.trim()) && line.indexOf('-') !== -1;
  }

  function renderTable(rows, includeBareDomains) {
    if (!rows.length) return '';
    var hasHeader = rows.length >= 2 && isTableSep(rows[1]);
    var html = '<div class="ovn-table-wrap"><table class="ovn-table">';
    var bodyStart = 0;
    if (hasHeader) {
      var hCells = parseTableRow(rows[0]);
      if (hCells.some(function(c) { return c !== ''; })) {
        html += '<thead><tr>' + hCells.map(function(c) { return '<th>' + linkify(c, includeBareDomains) + '</th>'; }).join('') + '</tr></thead>';
      }
      bodyStart = 2;
    }
    html += '<tbody>';
    for (var i = bodyStart; i < rows.length; i++) {
      if (isTableSep(rows[i])) continue;
      var cells = parseTableRow(rows[i]);
      html += '<tr>' + cells.map(function(c) { return '<td>' + linkify(c, includeBareDomains) + '</td>'; }).join('') + '</tr>';
    }
    html += '</tbody></table></div>';
    return html;
  }

  function isTopOrderedLine(trimmed) {
    return /^\d+\.\s+/.test(trimmed);
  }

  function isSubOrderedLine(line) {
    return /^(?: {2,}|\t+)(?:[a-z]{1,2}\.|\d+\.)\s+/.test(line);
  }

  function stripOrderedMarker(trimmed) {
    return trimmed.replace(/^(?:\d+|[a-z]{1,2})\.\s+/, '');
  }

  function createListWriter() {
    var stack = [];
    return {
      inOl: function() { return stack.length > 0 && stack[0].tag === 'ol'; },
      closeTop: function() {
        var top = stack.pop();
        if (!top) return '';
        return (top.liOpen ? '</li>' : '') + '</' + top.tag + '>';
      },
      closeAll: function() {
        var out = '';
        while (stack.length) out += this.closeTop();
        return out;
      },
      addItem: function(tag, depth, contentHtml) {
        var out = '';
        while (stack.length > depth) out += this.closeTop();
        if (stack.length === depth && stack[depth - 1].tag !== tag) out += this.closeTop();
        if (depth === 2 && stack.length === 0) {
          out += '<' + tag + '><li>';
          stack.push({ tag: tag, liOpen: true });
        }
        if (stack.length < depth) {
          out += '<' + tag + '>';
          stack.push({ tag: tag, liOpen: false });
        }
        var cur = stack[depth - 1];
        if (cur.liOpen) out += '</li>';
        out += '<li>' + contentHtml;
        cur.liOpen = true;
        return out;
      }
    };
  }

  function getTodayIso() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function getExcerpt(paragraphs) {
    if (!paragraphs || !paragraphs.length) return '';
    var text = paragraphs.map(function(b) {
      var s = String(b || '').trim();
      if (/^\|.*\|$/.test(s.split(/\r?\n/)[0] || '')) return '';
      return s;
    }).join(' ')
      .replace(/\[(IMAGE|SLIDESHOW)[^\]]*\]/gi, '')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '$1')
      .replace(/(^|\s)[-*•]\s+/g, ' ')
      .replace(/\*\*|\*|__/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return text.length > 200 ? text.substring(0, 200).trim() + '...' : text;
  }

  function hasAnyKnownPrefix(hash) {
    for (var i = 0; i < ALL_PREFIXES.length; i++) {
      if (hash.indexOf(ALL_PREFIXES[i]) === 0) return true;
    }
    return false;
  }

  /* ---------- Events Feed Mount ---------- */
  function mountEvents(container, cfg, mode, maxItems) {
    var isHome = (mode === 'home');
    container.classList.add('ovn-kind-events');
    container.classList.add(isHome ? 'ovn-mode-home' : 'ovn-mode-archive');
    container.innerHTML = '<div class="ovn-status">' + escapeHtml(isHome ? cfg.loadingHome : cfg.loadingArchive) + '</div>';

    var jsonUrl = REPO_BASE + cfg.file + '?v=' + new Date().getTime();
    var staticEvents = [];
    var flexEvents = [];
    var currentQuery = '';

    function scrollToEl(el) {
      if (!el) return;
      var y = el.getBoundingClientRect().top + window.pageYOffset - EVENTS_SCROLL_OFFSET;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }

    function renderEventText(str) {
      if (!str) return '';
      var lines = String(str).split(/\r?\n/);
      var html = '';
      var lw = createListWriter();
      var tableBuf = [];
      var needBreakBeforeText = false;

      function closeList() {
        var closed = lw.closeAll();
        if (closed) { html += closed; needBreakBeforeText = false; }
      }
      function flushTable() {
        if (tableBuf.length) {
          html += renderTable(tableBuf, true);
          tableBuf = [];
          needBreakBeforeText = false;
        }
      }

      lines.forEach(function(line) {
        var trimmed = line.trim();
        if (!trimmed) { flushTable(); closeList(); return; }
        if (trimmed.charAt(0) === '|' && trimmed.charAt(trimmed.length - 1) === '|' && trimmed.indexOf('|', 1) !== -1) {
          closeList();
          tableBuf.push(trimmed);
          return;
        }
        flushTable();

        if (/^(?: {2,}|\t+)[-*•]\s+/.test(line)) {
          html += lw.addItem('ul', 2, linkify(trimmed.replace(/^[-*•]\s+/, ''), true));
        } else if (/^[-*•]\s+/.test(trimmed)) {
          html += lw.addItem('ul', 1, linkify(trimmed.replace(/^[-*•]\s+/, ''), true));
        } else if (isSubOrderedLine(line)) {
          html += lw.addItem('ol', 2, linkify(stripOrderedMarker(trimmed), true));
        } else if (isTopOrderedLine(trimmed)) {
          html += lw.addItem('ol', 1, linkify(stripOrderedMarker(trimmed), true));
        } else {
          closeList();
          if (needBreakBeforeText) html += '<br>';
          html += linkify(trimmed, true);
          needBreakBeforeText = true;
        }
      });
      closeList();
      flushTable();
      return html;
    }

    function renderArchiveResults() {
      var resultsEl = container.querySelector('.ovn-events-results');
      var countEl = container.querySelector('.ovn-search-count');
      var clearBtn = container.querySelector('.ovn-search-clear');
      if (!resultsEl) return;

      var q = currentQuery.trim().toLowerCase();
      if (clearBtn) clearBtn.style.display = q ? 'inline-block' : 'none';

      var todayIso = getTodayIso();
      var activeFlex = flexEvents
        .filter(function(item) {
          var ed = (item.end_date || '').trim();
          return !ed || ed >= todayIso;
        })
        .sort(function(a, b) {
          return (a.end_date || '9999-99-99').localeCompare(b.end_date || '9999-99-99');
        })
        .filter(function(item) {
          if (!q) return true;
          return ((item.date_label || '') + ' ' + (item.text || '')).toLowerCase().indexOf(q) !== -1;
        });

      var filteredStatic = staticEvents.filter(function(item) {
        if (!q) return true;
        return ((item.label || '') + ' ' + (item.text || '')).toLowerCase().indexOf(q) !== -1;
      });

      var totalMatches = activeFlex.length + filteredStatic.length;
      if (countEl) countEl.textContent = q ? 'Showing ' + totalMatches + ' matching event(s)' : '';

      if (q && totalMatches === 0) {
        resultsEl.innerHTML = '<div class="ovn-status">No events match "' + escapeHtml(currentQuery.trim()) + '".</div>';
        return;
      }

      var html = '';
      html += '<div class="ovn-section-bar">' +
                '<h2 class="ovn-section-heading">Upcoming Events</h2>' +
                '<button type="button" class="ovn-nav-btn ovn-jump-standing">Standing Events &darr;</button>' +
              '</div>';
      if (!activeFlex.length) {
        html += '<div class="ovn-empty-sec">No upcoming dated events listed at this time.</div>';
      } else {
        activeFlex.forEach(function(item) {
          var lbl = item.date_label ? '<span class="ovn-event-label">' + escapeHtml(item.date_label) + ':</span> ' : '';
          html += '<div class="ovn-event-item">' + lbl + renderEventText(item.text || '') + '</div>';
        });
      }

      html += '<div class="ovn-section-bar ovn-standing-anchor">' +
                '<h2 class="ovn-section-heading">Standing Community Events</h2>' +
                '<button type="button" class="ovn-nav-btn ovn-jump-top">&uarr; Top</button>' +
              '</div>';
      if (!filteredStatic.length) {
        html += '<div class="ovn-empty-sec">No standing events listed.</div>';
      } else {
        filteredStatic.forEach(function(item) {
          var lbl = item.label ? '<span class="ovn-event-label">' + escapeHtml(item.label) + ':</span> ' : '';
          html += '<div class="ovn-event-item">' + lbl + renderEventText(item.text || '') + '</div>';
        });
      }

      resultsEl.innerHTML = html;

      var jumpBtn = resultsEl.querySelector('.ovn-jump-standing');
      var standingEl = resultsEl.querySelector('.ovn-standing-anchor');
      if (jumpBtn && standingEl) {
        jumpBtn.addEventListener('click', function() { scrollToEl(standingEl); });
      }
      var topBtn = resultsEl.querySelector('.ovn-jump-top');
      if (topBtn) {
        topBtn.addEventListener('click', function() { scrollToEl(container); });
      }
    }

    fetch(jsonUrl)
      .then(function(res) { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); })
      .then(function(data) {
        staticEvents = Array.isArray(data && data.static) ? data.static : [];
        flexEvents = Array.isArray(data && data.flex) ? data.flex : [];

        if (isHome) {
          var todayIso = getTodayIso();
          var upcoming = flexEvents
            .filter(function(item) {
              var ed = (item.end_date || '').trim();
              return !ed || ed >= todayIso;
            })
            .sort(function(a, b) {
              return (a.end_date || '9999-99-99').localeCompare(b.end_date || '9999-99-99');
            })
            .slice(0, maxItems);

          if (!upcoming.length) {
            container.innerHTML = '<div class="ovn-status">' + escapeHtml(cfg.emptyHome) + '</div>';
            return;
          }
          var html = '';
          upcoming.forEach(function(item) {
            var lbl = item.date_label ? '<span class="ovn-event-label">' + escapeHtml(item.date_label) + ':</span> ' : '';
            html += '<div class="ovn-event-item">' + lbl + renderEventText(item.text || '') + '</div>';
          });
          container.innerHTML = html;
        } else {
          container.innerHTML =
            '<div class="ovn-search-wrap">' +
              '<div class="ovn-search-row">' +
                '<input type="search" class="ovn-search-input" placeholder="' + escapeHtml(cfg.searchPlaceholder) + '" aria-label="Search events" />' +
                '<button type="button" class="ovn-search-clear">Clear</button>' +
              '</div>' +
              '<div class="ovn-search-count"></div>' +
            '</div>' +
            '<div class="ovn-events-results"></div>';

          var input = container.querySelector('.ovn-search-input');
          var clearBtn = container.querySelector('.ovn-search-clear');
          input.addEventListener('input', function() { currentQuery = this.value; renderArchiveResults(); });
          clearBtn.addEventListener('click', function() { currentQuery = ''; input.value = ''; renderArchiveResults(); input.focus(); });
          renderArchiveResults();
        }
      })
      .catch(function() {
        container.innerHTML = '<div class="ovn-status">' + escapeHtml(isHome ? cfg.errorHome : cfg.errorArchive) + '</div>';
      });
  }

  /* ---------- Standard / Obituary / History Feed Mount ---------- */
  function mountFeed(container, sectionKey, cfg, mode, maxItems, pageSize, hasSearch) {
    var isHome = (mode === 'home');
    var hashPrefix = isHome ? (cfg.hashPrefix || '') : '';
    var jsonUrl = REPO_BASE + cfg.file + '?v=' + new Date().getTime();

    container.classList.add('ovn-sec-' + sectionKey);
    container.classList.add(isHome ? 'ovn-mode-home' : 'ovn-mode-archive');
    container.innerHTML = '<div class="ovn-status">' + escapeHtml(cfg.loading) + '</div>';

    var itemsData = [];
    var currentQuery = '';
    var visibleCount = pageSize;
    var listRendered = false;
    var currentGallery = [];
    var slideshowCounter = 0;
    var activeFlipbookCleanup = null;

    function getTitle(item) {
      return cfg.isObituary ? (item.name || '') : (item.title || '');
    }

    function formatMeta(item) {
      var parts = [];
      if (cfg.isObituary) {
        if (item.location) parts.push(item.location);
        if (item.date) parts.push('Published ' + item.date);
      } else {
        if (item.author) parts.push(item.location ? item.author + ' (' + item.location + ')' : item.author);
        else if (item.location) parts.push(item.location);
        if (item.date) parts.push(item.date);
        if (cfg.flipbook && item.flipbook_pages && item.flipbook_pages.length) {
          parts.push(item.flipbook_pages.length + ' pages');
        }
      }
      return parts.join(' \u2022 ');
    }

    function matchesQuery(item, q) {
      if (!q) return true;
      var fields = cfg.isObituary
        ? [item.name || '', item.lifespan || '', item.location || '', item.date || '', (item.paragraphs || []).join(' ')]
        : [item.title || '', item.author || '', item.location || '', item.date || '', (item.paragraphs || []).join(' ')];
      return fields.join(' ').toLowerCase().indexOf(q) !== -1;
    }

    function openLightbox(gallery, startIndex) {
      var existing = container.querySelector('.ovn-lightbox');
      if (existing) existing.remove();
      if (!gallery || !gallery.length) return;

      var idx = startIndex || 0;
      var lb = document.createElement('div');
      lb.className = 'ovn-lightbox';
      lb.innerHTML =
        '<button type="button" class="ovn-lb-close" aria-label="Close">&times;</button>' +
        (gallery.length > 1 ? '<button type="button" class="ovn-lb-nav ovn-lb-prev" aria-label="Previous">&#10094;</button>' : '') +
        '<img class="ovn-lb-img" src="" alt="" />' +
        '<div class="ovn-lb-cap"></div>' +
        (gallery.length > 1 ? '<button type="button" class="ovn-lb-nav ovn-lb-next" aria-label="Next">&#10095;</button>' : '');

      container.appendChild(lb);
      var imgEl = lb.querySelector('.ovn-lb-img');
      var capEl = lb.querySelector('.ovn-lb-cap');

      function show(i) {
        idx = (i + gallery.length) % gallery.length;
        imgEl.src = gallery[idx].url;
        capEl.textContent = gallery[idx].caption || '';
      }
      show(idx);

      function close() { lb.remove(); document.removeEventListener('keydown', onKey); }
      function onKey(e) {
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft' && gallery.length > 1) show(idx - 1);
        if (e.key === 'ArrowRight' && gallery.length > 1) show(idx + 1);
      }

      lb.querySelector('.ovn-lb-close').addEventListener('click', close);
      lb.addEventListener('click', function(e) { if (e.target === lb) close(); });
      if (gallery.length > 1) {
        lb.querySelector('.ovn-lb-prev').addEventListener('click', function() { show(idx - 1); });
        lb.querySelector('.ovn-lb-next').addEventListener('click', function() { show(idx + 1); });
      }
      document.addEventListener('keydown', onKey);
    }

    function renderBody(paragraphs, slideshowsOut) {
      var html = '';
      var lw = createListWriter();
      var tableBuf = [];
      function closeList() { html += lw.closeAll(); }
      function flushTable() { if (tableBuf.length) { html += renderTable(tableBuf, false); tableBuf = []; } }

      (paragraphs || []).forEach(function(block) {
        var lines = String(block).split(/\r?\n/);
        lines.forEach(function(line) {
          var trimmed = line.trim();
          if (!trimmed) { flushTable(); return; }

          if (trimmed.charAt(0) === '|' && trimmed.charAt(trimmed.length - 1) === '|' && trimmed.indexOf('|', 1) !== -1) {
            closeList();
            tableBuf.push(trimmed);
            return;
          }
          flushTable();

          var imgMatch = trimmed.match(/^\[IMAGE:\s*(left|center|right)((?:\s+(?:\d+%|cap-(?:left|center|right|justify)))*)\s*\|\s*([^|\]]+)(?:\|\s*([^\]]*))?\]$/i);
          if (imgMatch) {
            closeList();
            var align = imgMatch[1].toLowerCase();
            var imgMods = imgMatch[2] || '';
            var scaleM = imgMods.match(/(\d+)%/);
            var capAlM = imgMods.match(/cap-(left|center|right|justify)/i);
            var scale = scaleM ? parseInt(scaleM[1], 10) : 100;
            var capAlign = capAlM ? capAlM[1].toLowerCase() : 'center';
            var url = imgMatch[3].trim();
            var cap = (imgMatch[4] || '').trim();
            var gIdx = currentGallery.length;
            currentGallery.push({ url: url, caption: cap });
            var sizeStyle = '';
            if (scale && scale !== 100) {
              if (align === 'center') {
                sizeStyle = ' style="max-width:' + Math.round(760 * scale / 100) + 'px;"';
              } else {
                var px = Math.round(320 * scale / 100);
                var pct = Math.min(100, Math.round(45 * scale / 100));
                sizeStyle = ' style="width:' + px + 'px;max-width:' + pct + '%;"';
              }
            }
            html += '<figure class="ovn-inline-fig ovn-align-' + align + '"' + sizeStyle + '>' +
                      '<img src="' + escapeHtml(url) + '" alt="' + escapeHtml(cap) + '" data-lb-idx="' + gIdx + '" loading="lazy" />' +
                      (cap ? '<figcaption class="ovn-caption ovn-cap-' + capAlign + '">' + escapeHtml(cap) + '</figcaption>' : '') +
                    '</figure>';
            return;
          }

          var ssMatch = trimmed.match(/^\[SLIDESHOW((?:\s+(?:left|center|right|\d+%|cap-(?:left|center|right|justify)))*)?:\s*([^\]]+)\]$/i);
          if (ssMatch) {
            closeList();
            var ssMods = ssMatch[1] || '';
            var ssScaleM = ssMods.match(/(\d+)%/);
            var ssCapM = ssMods.match(/cap-(left|center|right|justify)/i);
            var ssAlignM = ssMods.replace(/cap-(?:left|center|right|justify)/gi, '').match(/\b(left|center|right)\b/i);
            var ssScale = ssScaleM ? parseInt(ssScaleM[1], 10) : 100;
            var ssCapAlign = ssCapM ? ssCapM[1].toLowerCase() : 'left';
            var ssAlign = ssAlignM ? ssAlignM[1].toLowerCase() : 'center';
            var slides = ssMatch[2].split('||').map(function(part) {
              var pieces = part.split('::');
              return { url: (pieces[0] || '').trim(), caption: (pieces[1] || '').trim() };
            }).filter(function(s) { return s.url; });

            if (slides.length) {
              var ssKey = 'ss-' + (++slideshowCounter);
              slideshowsOut.push({ key: ssKey, slides: slides });
              var ssBoxStyle = '';
              var ssImgStyle = '';
              if (ssScale && ssScale !== 100) {
                if (ssAlign === 'center') {
                  ssBoxStyle = ' style="max-width:' + Math.round(760 * ssScale / 100) + 'px;"';
                  ssImgStyle = ' style="max-height:' + Math.round(480 * ssScale / 100) + 'px;"';
                } else {
                  var ssPx = Math.round(320 * ssScale / 100);
                  var ssPct = Math.min(100, Math.round(45 * ssScale / 100));
                  ssBoxStyle = ' style="width:' + ssPx + 'px;max-width:' + ssPct + '%;"';
                  ssImgStyle = ' style="max-height:' + Math.round(280 * ssScale / 100) + 'px;"';
                }
              }
              html += '<div class="ovn-slideshow ovn-align-' + ssAlign + '" data-ss-key="' + ssKey + '"' + ssBoxStyle + '>' +
                        '<div class="ovn-slide-stage">' +
                          '<button type="button" class="ovn-slide-nav ovn-slide-prev" aria-label="Previous">&#10094;</button>' +
                          '<img class="ovn-slide-img"' + ssImgStyle + ' src="' + escapeHtml(slides[0].url) + '" alt="' + escapeHtml(slides[0].caption) + '" />' +
                          '<button type="button" class="ovn-slide-nav ovn-slide-next" aria-label="Next">&#10095;</button>' +
                        '</div>' +
                        '<div class="ovn-slide-bar">' +
                          '<span class="ovn-slide-cap ovn-cap-' + ssCapAlign + '">' + escapeHtml(slides[0].caption) + '</span>' +
                          '<span class="ovn-slide-count">1 / ' + slides.length + '</span>' +
                        '</div>' +
                      '</div>';
            }
            return;
          }

          if (/^(?: {2,}|\t+)[-*•]\s+/.test(line)) {
            html += lw.addItem('ul', 2, linkify(trimmed.replace(/^[-*•]\s+/, ''), false));
          } else if (/^[-*•]\s+/.test(trimmed)) {
            html += lw.addItem('ul', 1, linkify(trimmed.replace(/^[-*•]\s+/, ''), false));
          } else if (isSubOrderedLine(line)) {
            html += lw.addItem('ol', 2, linkify(stripOrderedMarker(trimmed), false));
          } else if (isTopOrderedLine(trimmed)) {
            html += lw.addItem('ol', 1, linkify(stripOrderedMarker(trimmed), false));
          } else {
            closeList();
            html += '<p>' + linkify(trimmed, false) + '</p>';
          }
        });
        flushTable();
      });
      closeList();
      flushTable();
      return html;
    }

    function initSlideshows(overlayEl, slideshows) {
      slideshows.forEach(function(ss) {
        var el = overlayEl.querySelector('.ovn-slideshow[data-ss-key="' + ss.key + '"]');
        if (!el) return;
        var cur = 0;
        var imgEl = el.querySelector('.ovn-slide-img');
        var capEl = el.querySelector('.ovn-slide-cap');
        var countEl = el.querySelector('.ovn-slide-count');

        function update(n) {
          cur = (n + ss.slides.length) % ss.slides.length;
          imgEl.src = ss.slides[cur].url;
          imgEl.alt = ss.slides[cur].caption || '';
          capEl.textContent = ss.slides[cur].caption || '';
          countEl.textContent = (cur + 1) + ' / ' + ss.slides.length;
        }

        el.querySelector('.ovn-slide-prev').addEventListener('click', function() { update(cur - 1); });
        el.querySelector('.ovn-slide-next').addEventListener('click', function() { update(cur + 1); });
        imgEl.addEventListener('click', function() { openLightbox(ss.slides, cur); });
      });
    }

    function launchMailtoFallback(to, from, msg, articleTitle) {
      var subject = (cfg.emailSubjectPrefix || '') + articleTitle + ' — The Ogden Valley News';
      var bodyLines = [from + ' ' + cfg.emailIntro, '', articleTitle, window.location.href];
      if (msg) bodyLines.push('', 'Message from ' + from + ':', msg);
      window.location.href = 'mailto:' + encodeURIComponent(to) +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(bodyLines.join('\n'));
    }

    function openShareModal(articleTitle) {
      var existing = container.querySelector('.ovn-modal-backdrop');
      if (existing) existing.remove();

      var backdrop = document.createElement('div');
      backdrop.className = 'ovn-modal-backdrop';
      backdrop.innerHTML =
        '<div class="ovn-modal-box" role="dialog" aria-modal="true">' +
          '<div class="ovn-modal-header">' +
            '<h3 class="ovn-modal-title">Share via Email</h3>' +
            '<button type="button" class="ovn-modal-close" aria-label="Close">&times;</button>' +
          '</div>' +
          '<form class="ovn-share-form">' +
            '<div class="ovn-form-group"><label class="ovn-form-label">Recipient Email Address *</label><input type="email" class="ovn-form-control ovn-share-to" required /></div>' +
            '<div class="ovn-form-group"><label class="ovn-form-label">Your Name *</label><input type="text" class="ovn-form-control ovn-share-from" required /></div>' +
            '<div class="ovn-form-group"><label class="ovn-form-label">Personal Message (optional)</label><textarea class="ovn-form-control ovn-share-msg" rows="3"></textarea></div>' +
            '<div class="ovn-share-status"></div>' +
            '<div class="ovn-modal-footer">' +
              '<button type="button" class="ovn-btn-copy">Copy Link</button>' +
              '<button type="submit" class="ovn-btn-send">Send Email</button>' +
            '</div>' +
          '</form>' +
        '</div>';
      container.appendChild(backdrop);

      function closeModal() { backdrop.remove(); }
      backdrop.querySelector('.ovn-modal-close').addEventListener('click', closeModal);
      backdrop.addEventListener('click', function(e) { if (e.target === backdrop) closeModal(); });

      backdrop.querySelector('.ovn-btn-copy').addEventListener('click', function() {
        var btn = this;
        function done() { btn.textContent = 'Copied!'; setTimeout(function() { btn.textContent = 'Copy Link'; }, 2000); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(window.location.href).then(done).catch(done);
        } else { done(); }
      });

      backdrop.querySelector('.ovn-share-form').addEventListener('submit', function(e) {
        e.preventDefault();
        var to = backdrop.querySelector('.ovn-share-to').value.trim();
        var from = backdrop.querySelector('.ovn-share-from').value.trim();
        var msg = backdrop.querySelector('.ovn-share-msg').value.trim();
        var sendBtn = backdrop.querySelector('.ovn-btn-send');
        var statusEl = backdrop.querySelector('.ovn-share-status');
        sendBtn.disabled = true;
        sendBtn.textContent = 'Sending...';
        fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: EMAILJS_SERVICE_ID,
            template_id: EMAILJS_TEMPLATE_ID,
            user_id: EMAILJS_PUBLIC_KEY,
            template_params: {
              to_email: to,
              from_name: from,
              article_title: articleTitle,
              article_url: window.location.href,
              message: msg ? 'Message from ' + from + ':\n' + msg : ''
            }
          })
        })
        .then(function(res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          statusEl.style.color = '#2e7d32';
          statusEl.textContent = 'Email sent successfully!';
          setTimeout(closeModal, 1400);
        })
        .catch(function() {
          statusEl.style.color = '#555';
          statusEl.textContent = 'Opening your email app...';
          setTimeout(function() { launchMailtoFallback(to, from, msg, articleTitle); closeModal(); }, 700);
        });
      });

      backdrop.querySelector('.ovn-share-to').focus();
    }

    function closeReader() {
      if (activeFlipbookCleanup) {
        activeFlipbookCleanup();
        activeFlipbookCleanup = null;
      }
      var lb = container.querySelector('.ovn-lightbox');
      if (lb) lb.remove();
      var modal = container.querySelector('.ovn-modal-backdrop');
      if (modal) modal.remove();
      var overlay = container.querySelector('.ovn-reader-overlay, .ovn-fb-lightbox');
      if (overlay) {
        overlay.remove();
        document.body.style.overflow = '';
      }
    }

    function renderFlipbook(item) {
      closeReader();
      var pages = item.flipbook_pages || [];
      if (!pages.length) return;

      var curIdx = 0;
      var baseScale = 1, userZoom = 1, panX = 0, panY = 0;
      var isDragging = false, startX = 0, startY = 0, initialPanX = 0, initialPanY = 0;

      var overlay = document.createElement('div');
      overlay.className = 'ovn-fb-lightbox';
      overlay.innerHTML =
        '<div class="ovn-fb-topbar">' +
          '<div class="ovn-fb-title">' + escapeHtml(item.title || 'Historical Flipbook') + '</div>' +
          '<div class="ovn-fb-top-actions">' +
            '<button type="button" class="ovn-share-btn ovn-fb-share">Share</button>' +
            '<button type="button" class="ovn-fb-close" aria-label="Close">&times;</button>' +
          '</div>' +
        '</div>' +
        '<div class="ovn-fb-stage">' +
          '<div class="ovn-fb-scaler"><div class="ovn-fb-book"></div></div>' +
          '<button type="button" class="ovn-fb-arrow ovn-fb-prev" aria-label="Previous">&#10094;</button>' +
          '<button type="button" class="ovn-fb-arrow ovn-fb-next" aria-label="Next">&#10095;</button>' +
          '<div class="ovn-fb-toolbar">' +
            '<button type="button" class="ovn-fb-tbtn ovn-fb-zout">&#8722;</button>' +
            '<button type="button" class="ovn-fb-tbtn ovn-fb-reset">Reset</button>' +
            '<button type="button" class="ovn-fb-tbtn ovn-fb-zin">&#43;</button>' +
            '<div class="ovn-fb-pagebox">' +
              '<input type="number" class="ovn-fb-pageinput" value="1" min="1" max="' + pages.length + '" />' +
              '<span style="white-space:nowrap;">/ ' + pages.length + '</span>' +
            '</div>' +
          '</div>' +
        '</div>';

      container.appendChild(overlay);
      document.body.style.overflow = 'hidden';

      var bookEl = overlay.querySelector('.ovn-fb-book');
      var stageEl = overlay.querySelector('.ovn-fb-stage');
      var scalerEl = overlay.querySelector('.ovn-fb-scaler');
      var toolbarEl = overlay.querySelector('.ovn-fb-toolbar');
      var pageInput = overlay.querySelector('.ovn-fb-pageinput');

      pages.forEach(function(url, i) {
        var p = document.createElement('div');
        p.className = 'ovn-fb-page' + (i === 0 ? ' active' : '');
        p.style.backgroundImage = 'url("' + url.replace(/"/g, '\\"') + '")';
        bookEl.appendChild(p);
      });

      function updateTransform() {
        scalerEl.style.transform = 'translate(' + panX + 'px, ' + panY + 'px) scale(' + (baseScale * userZoom) + ')';
      }
      function resizeBook() {
        if (!stageEl) return;
        var padding = 100;
        var scaleX = (stageEl.offsetWidth - padding) / 528;
        var scaleY = (stageEl.offsetHeight - padding) / 686;
        baseScale = Math.max(0.2, Math.min(scaleX, scaleY));
        updateTransform();
      }
      function updateDisplay() {
        bookEl.querySelectorAll('.ovn-fb-page').forEach(function(el, i) { el.classList.toggle('active', i === curIdx); });
        pageInput.value = curIdx + 1;
      }
      function goNext(e) { if (e) e.stopPropagation(); if (curIdx < pages.length - 1) { curIdx++; updateDisplay(); } }
      function goPrev(e) { if (e) e.stopPropagation(); if (curIdx > 0) { curIdx--; updateDisplay(); } }

      overlay.querySelector('.ovn-fb-prev').addEventListener('click', goPrev);
      overlay.querySelector('.ovn-fb-next').addEventListener('click', goNext);
      overlay.querySelector('.ovn-fb-zin').addEventListener('click', function() { userZoom += 0.2; updateTransform(); });
      overlay.querySelector('.ovn-fb-zout').addEventListener('click', function() { if (userZoom > 0.4) { userZoom -= 0.2; updateTransform(); } });
      overlay.querySelector('.ovn-fb-reset').addEventListener('click', function() { userZoom = 1; panX = 0; panY = 0; updateTransform(); });

      toolbarEl.addEventListener('click', function(e) { e.stopPropagation(); });
      pageInput.addEventListener('change', function() {
        var val = parseInt(this.value, 10) || 1;
        curIdx = Math.max(0, Math.min(pages.length - 1, val - 1));
        updateDisplay();
        this.blur();
      });
      pageInput.addEventListener('focus', function() { toolbarEl.classList.add('keyboard-up'); });
      pageInput.addEventListener('blur', function() { toolbarEl.classList.remove('keyboard-up'); });

      overlay.querySelector('.ovn-fb-share').addEventListener('click', function() {
        openShareModal(item.title || 'Historical Flipbook');
      });
      overlay.querySelector('.ovn-fb-close').addEventListener('click', function() {
        history.pushState('', document.title, window.location.pathname + window.location.search);
        closeReader();
      });

      function onMouseDown(e) {
        if (e.target.closest('.ovn-fb-toolbar') || e.target.closest('.ovn-fb-arrow') || e.target.closest('.ovn-fb-topbar')) return;
        isDragging = true;
        startX = e.clientX; startY = e.clientY;
        initialPanX = panX; initialPanY = panY;
      }
      function onMouseMove(e) {
        if (!isDragging) return;
        panX = initialPanX + (e.clientX - startX);
        panY = initialPanY + (e.clientY - startY);
        updateTransform();
      }
      function onMouseUp() { isDragging = false; }

      function onTouchStart(e) {
        if (e.touches.length !== 1 || e.target.closest('.ovn-fb-toolbar') || e.target.closest('.ovn-fb-arrow') || e.target.closest('.ovn-fb-topbar')) return;
        isDragging = true;
        startX = e.touches[0].clientX; startY = e.touches[0].clientY;
        initialPanX = panX; initialPanY = panY;
      }
      function onTouchMove(e) {
        if (!isDragging || e.touches.length !== 1) return;
        panX = initialPanX + (e.touches[0].clientX - startX);
        panY = initialPanY + (e.touches[0].clientY - startY);
        updateTransform();
      }
      function onTouchEnd() { isDragging = false; }

      function onKeyDown(e) {
        if (container.querySelector('.ovn-modal-backdrop')) return;
        if (document.activeElement === pageInput) return;
        if (e.key === 'Escape') {
          history.pushState('', document.title, window.location.pathname + window.location.search);
          closeReader();
        } else if (e.key === 'ArrowRight') {
          goNext();
        } else if (e.key === 'ArrowLeft') {
          goPrev();
        }
      }

      stageEl.addEventListener('mousedown', onMouseDown);
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      stageEl.addEventListener('touchstart', onTouchStart, { passive: true });
      stageEl.addEventListener('touchmove', onTouchMove, { passive: true });
      stageEl.addEventListener('touchend', onTouchEnd);
      window.addEventListener('resize', resizeBook);
      document.addEventListener('keydown', onKeyDown);

      activeFlipbookCleanup = function() {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('resize', resizeBook);
        document.removeEventListener('keydown', onKeyDown);
      };

      setTimeout(resizeBook, 40);
    }

    function buildCardHtml(item) {
      var title = getTitle(item);
      var thumbHtml = item.image ? '<img class="ovn-thumb" src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(title) + '" loading="lazy" />' : '';
      var fbBadge = (cfg.flipbook && item.flipbook_pages && item.flipbook_pages.length) ? '<span class="ovn-fb-badge">Flipbook</span>' : '';
      var lifespanHtml = (cfg.isObituary && item.lifespan) ? '<div class="ovn-lifespan">' + escapeHtml(item.lifespan) + '</div>' : '';
      var excerptText = getExcerpt(item.paragraphs);

      return '<div class="ovn-card" data-id="' + escapeHtml(item.id) + '">' +
               thumbHtml +
               '<div class="ovn-summary">' +
                 '<h2 class="ovn-title">' + escapeHtml(title) + fbBadge + '</h2>' +
                 lifespanHtml +
                 '<div class="ovn-meta">' + escapeHtml(formatMeta(item)) + '</div>' +
                 (excerptText ? '<p class="ovn-excerpt">' + escapeHtml(excerptText) + '</p>' : '') +
               '</div>' +
             '</div>';
    }

    function renderCards() {
      var listEl = hasSearch ? container.querySelector('.ovn-results') : container;
      if (!listEl) return;

      if (hasSearch) {
        var countEl = container.querySelector('.ovn-search-count');
        var clearBtn = container.querySelector('.ovn-search-clear');
        var q = currentQuery.trim().toLowerCase();
        if (clearBtn) clearBtn.style.display = q ? 'inline-block' : 'none';

        var filtered = itemsData.filter(function(item) { return matchesQuery(item, q); });
        var visible = filtered.slice(0, visibleCount);
        var remaining = filtered.length - visible.length;

        if (countEl) countEl.textContent = q ? 'Showing ' + visible.length + ' of ' + filtered.length + ' matching ' + cfg.nounPlural : '';
        if (!filtered.length) {
          listEl.innerHTML = '<div class="ovn-status">No ' + escapeHtml(cfg.nounPlural) + ' match "' + escapeHtml(currentQuery.trim()) + '".</div>';
          return;
        }

        var html = visible.map(buildCardHtml).join('');
        if (remaining > 0) {
          html += '<div class="ovn-load-more-wrap"><button type="button" class="ovn-load-more-btn">Load More (' + remaining + ' remaining)</button></div>';
        }
        listEl.innerHTML = html;

        var loadMoreBtn = listEl.querySelector('.ovn-load-more-btn');
        if (loadMoreBtn) {
          loadMoreBtn.addEventListener('click', function() { visibleCount += pageSize; renderCards(); });
        }
      } else {
        var homeSlice = itemsData.slice(0, maxItems);
        listEl.innerHTML = homeSlice.map(buildCardHtml).join('');
      }

      listEl.querySelectorAll('.ovn-card').forEach(function(card) {
        card.addEventListener('click', function() {
          window.location.hash = encodeURIComponent(hashPrefix + this.getAttribute('data-id'));
        });
      });
    }

    function renderList() {
      if (listRendered) return;
      if (!itemsData.length) {
        container.innerHTML = '<div class="ovn-status">' + escapeHtml(cfg.empty) + '</div>';
        return;
      }

      if (hasSearch) {
        container.innerHTML =
          '<div class="ovn-search-wrap">' +
            '<div class="ovn-search-row">' +
              '<input type="search" class="ovn-search-input" placeholder="' + escapeHtml(cfg.searchPlaceholder) + '" aria-label="Search ' + escapeHtml(cfg.nounPlural) + '" />' +
              '<button type="button" class="ovn-search-clear">Clear</button>' +
            '</div>' +
            '<div class="ovn-search-count"></div>' +
          '</div>' +
          '<div class="ovn-results"></div>';

        listRendered = true;
        var input = container.querySelector('.ovn-search-input');
        var clearBtn = container.querySelector('.ovn-search-clear');
        input.value = currentQuery;

        input.addEventListener('input', function() { currentQuery = this.value; visibleCount = pageSize; renderCards(); });
        clearBtn.addEventListener('click', function() { currentQuery = ''; visibleCount = pageSize; input.value = ''; renderCards(); input.focus(); });
        renderCards();
      } else {
        listRendered = true;
        renderCards();
      }
    }

    function renderItem(id) {
      renderList();
      var item = itemsData.find(function(x) { return x.id === id; });
      if (!item) { closeReader(); return; }

      var title = getTitle(item);
      if (window.ovnTrackArticle) {
        window.ovnTrackArticle(isHome ? cfg.trackHome : cfg.trackArchive, item.id, title);
      }

      if (cfg.flipbook && item.flipbook_pages && item.flipbook_pages.length) {
        renderFlipbook(item);
        return;
      }

      closeReader();

      currentGallery = [];
      var portraitHtml = '';
      if (cfg.portrait && item.image) {
        var pIdx = currentGallery.length;
        currentGallery.push({ url: item.image, caption: item.caption || '' });
        var pCapAl = /^(left|center|right|justify)$/i.test(item.caption_align || '') ? item.caption_align.toLowerCase() : 'center';
        portraitHtml = '<figure class="ovn-portrait-wrap">' +
            '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.caption || title) + '" data-lb-idx="' + pIdx + '" />' +
            (item.caption ? '<figcaption class="ovn-caption ovn-cap-' + pCapAl + '">' + escapeHtml(item.caption) + '</figcaption>' : '') +
          '</figure>';
      }

      var lifespanHtml = (cfg.isObituary && item.lifespan)
        ? '<div class="ovn-article-lifespan">' + escapeHtml(item.lifespan) + '</div>'
        : '';

      var slideshows = [];
      var bodyHtml = renderBody(item.paragraphs, slideshows);
      var signoffHtml = (cfg.signoff && item.author)
        ? '<div class="ovn-signoff">\u2014 ' + escapeHtml(item.author) + (item.location ? ', ' + escapeHtml(item.location) : '') + '</div>'
        : '';
      var footerText = (item.footer || '').trim();
      var footerHtml = footerText
        ? '<div class="ovn-footer">' + footerText.split(/\r?\n/).map(function(line) { return linkify(line, false); }).join('<br>') + '</div>'
        : '';

      var backLabel = isHome ? 'Back' : cfg.backArchive;

      var overlay = document.createElement('div');
      overlay.className = 'ovn-reader-overlay';
      overlay.innerHTML =
        '<div class="ovn-reader-inner">' +
          '<div class="ovn-article-actions">' +
            '<button type="button" class="ovn-back">&larr; ' + escapeHtml(backLabel) + '</button>' +
            '<button type="button" class="ovn-share-btn">Share</button>' +
          '</div>' +
          '<article class="ovn-clearfix">' +
            '<h1 class="ovn-article-title">' + escapeHtml(title) + '</h1>' +
            lifespanHtml +
            '<div class="ovn-article-meta">' + escapeHtml(formatMeta(item)) + '</div>' +
            portraitHtml +
            '<div class="ovn-body">' + bodyHtml + '</div>' +
            signoffHtml +
            footerHtml +
          '</article>' +
        '</div>';

      container.appendChild(overlay);
      document.body.style.overflow = 'hidden';
      overlay.scrollTop = 0;

      overlay.querySelectorAll('img[data-lb-idx]').forEach(function(img) {
        img.addEventListener('click', function() {
          openLightbox(currentGallery, parseInt(this.getAttribute('data-lb-idx'), 10));
        });
      });

      initSlideshows(overlay, slideshows);

      overlay.querySelector('.ovn-back').addEventListener('click', function() {
        history.pushState('', document.title, window.location.pathname + window.location.search);
        closeReader();
      });

      overlay.querySelector('.ovn-share-btn').addEventListener('click', function() {
        openShareModal(title || cfg.nounSingular);
      });
    }

    function handleRoute() {
      var hash = decodeURIComponent((window.location.hash || '').replace(/^#/, ''));
      if (isHome) {
        if (hashPrefix && hash.indexOf(hashPrefix) === 0) {
          renderItem(hash.slice(hashPrefix.length));
        } else {
          closeReader();
          renderList();
        }
      } else {
        if (hash && !hasAnyKnownPrefix(hash)) {
          renderItem(hash);
        } else {
          closeReader();
          renderList();
        }
      }
    }

    window.addEventListener('hashchange', handleRoute);

    fetch(jsonUrl)
      .then(function(res) { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); })
      .then(function(data) { itemsData = Array.isArray(data) ? data : []; handleRoute(); })
      .catch(function() { container.innerHTML = '<div class="ovn-status">' + escapeHtml(cfg.error) + '</div>'; });
  }

  /* ---------- Bootstrapper ---------- */
  function initFeedElement(el) {
    if (!el || el.getAttribute('data-ovn-mounted') === '1') return;
    var sectionKey = (el.getAttribute('data-section') || '').trim().toLowerCase();
    var cfg = SECTIONS[sectionKey];
    if (!cfg) return;
    el.setAttribute('data-ovn-mounted', '1');

    var mode = (el.getAttribute('data-mode') || 'archive').trim().toLowerCase();
    var maxAttr = parseInt(el.getAttribute('data-max'), 10);
    var legacyMax = cfg.legacyMaxVar && window[cfg.legacyMaxVar] ? parseInt(window[cfg.legacyMaxVar], 10) : 0;
    var maxItems = (!isNaN(maxAttr) && maxAttr > 0) ? maxAttr : (legacyMax || cfg.defaultHomeMax || 3);

    if (cfg.kind === 'events') {
      mountEvents(el, cfg, mode, maxItems);
      return;
    }

    var pageSizeAttr = parseInt(el.getAttribute('data-page-size'), 10);
    var pageSize = (!isNaN(pageSizeAttr) && pageSizeAttr > 0)
      ? pageSizeAttr
      : ((mode === 'home' && !isNaN(maxAttr) && maxAttr > 0) ? maxAttr : DEFAULT_PAGE_SIZE);

    var searchAttr = el.getAttribute('data-search');
    var hasSearch;
    if (searchAttr === 'true') hasSearch = true;
    else if (searchAttr === 'false') hasSearch = false;
    else hasSearch = (mode !== 'home') || Boolean(cfg.homeHasSearch);

    mountFeed(el, sectionKey, cfg, mode, maxItems, pageSize, hasSearch);
  }

  function initAll() {
    document.querySelectorAll('.ovn-feed[data-section]').forEach(initFeedElement);
  }

  window.OVNEngine = {
    init: initAll,
    sections: SECTIONS
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
