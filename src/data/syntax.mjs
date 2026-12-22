const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

export function highlightJsonLine(line) {
  const escaped = escapeHtml(line);
  // Key: value lines
  const keyMatch = escaped.match(/^(\s*)(&quot;[^&]+&quot;)(\s*:\s*)(.*)$/);
  if (keyMatch) {
    const [, indent, key, sep, rest] = keyMatch;
    const styledVal = rest
      .replace(/^(&quot;.*&quot;)(,?)$/, '<span class="syn-str">$1</span><span class="syn-punct">$2</span>')
      .replace(/^(-?\d+(?:\.\d+)?)(,?)$/, '<span class="syn-num">$1</span><span class="syn-punct">$2</span>')
      .replace(/^(true|false|null)(,?)$/, '<span class="syn-bool">$1</span><span class="syn-punct">$2</span>')
      .replace(/^([\[{])$/, '<span class="syn-punct">$1</span>');
    return `${indent}<span class="syn-key">${key}</span><span class="syn-punct">${sep}</span>${styledVal}`;
  }
  // Standalone string element in array
  const strMatch = escaped.match(/^(\s*)(&quot;.*&quot;)(,?)$/);
  if (strMatch) {
    const [, indent, str, comma] = strMatch;
    return `${indent}<span class="syn-str">${str}</span><span class="syn-punct">${comma}</span>`;
  }
  return escaped.replace(/([\[\]{},])/g, '<span class="syn-punct">$1</span>');
}

export function highlightYamlLine(line) {
  const escaped = escapeHtml(line);
  // Split inline comment outside quotes
  let code = escaped;
  let comment = '';
  const commentIdx = escaped.indexOf(' # ');
  if (commentIdx !== -1) {
    code = escaped.slice(0, commentIdx);
    comment = `<span class="syn-comment">${escaped.slice(commentIdx)}</span>`;
  }
  const kv = code.match(/^(\s*(?:-\s+)?)([A-Za-z0-9_-]+)(\s*:\s*)(.*)$/);
  if (kv) {
    const [, prefix, key, sep, val] = kv;
    let styledVal = val;
    if (val.includes('${{')) {
      styledVal = `<span class="syn-expr">${val}</span>`;
    } else if (/^&#39;.*&#39;$/.test(val) || /^&quot;.*&quot;$/.test(val)) {
      styledVal = `<span class="syn-str">${val}</span>`;
    } else if (/^(true|false|\d+)$/.test(val)) {
      styledVal = `<span class="syn-num">${val}</span>`;
    } else if (val.length > 0) {
      styledVal = `<span class="syn-str">${val}</span>`;
    }
    const styledPrefix = prefix.replace('-', '<span class="syn-punct">-</span>');
    return `${styledPrefix}<span class="syn-key">${key}</span><span class="syn-punct">${sep}</span>${styledVal}${comment}`;
  }
  return `${code}${comment}`;
}

export function parseScanSummary(rawText) {
  const lines = rawText.trimEnd().split('\n');
  const coverageLine = lines[0] || '';
  const headlineLine = lines.find((l) => /^\d+\s+secrets?\s+reached/i.test(l)) || '';
  const exitLine = lines.find((l) => l.startsWith('Exit ')) || '';

  const findings = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const m = line.match(/^\s{2}(\S+)\s+fp\s+([a-f0-9]+)\s+(.+?)\s{2}(\d+\s+sessions?,\s+\d{4}-\d{2}-\d{2})$/);
    if (m) {
      const next = lines[i + 1] || '';
      const fix = next.startsWith('      ') ? next.trim() : '';
      findings.push({
        kind: m[1],
        fp: m[2],
        route: m[3],
        meta: m[4],
        fix,
      });
    }
  }

  return { coverageLine, headlineLine, exitLine, findings };
}
