const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// ── Patch 1: Add _vidStageInit after autoLogTool call ──
const ANCHOR1 = "autoLogTool('generate_video_hf', userPrompt, 'higgsfield-supercomputer');";
const REPLACEMENT1 = ANCHOR1 + "\n  _vidStageInit(uid);";
const count1 = html.split(ANCHOR1).length - 1;
console.log('Patch1 anchor matches:', count1);
if (count1 === 1) {
  html = html.replace(ANCHOR1, REPLACEMENT1);
  console.log('Patch1 OK: _vidStageInit added');
} else {
  console.log('ERROR patch1');
  process.exit(1);
}

// ── Patch 2: Insert chained pipeline check BEFORE "const body = {" ──
const ANCHOR2 = 'const body = {\n      prompt: finalPrompt, model, duration, aspectRatio: ar, quality,';
const REPLACEMENT2 = `// ─── Chained pipeline for long videos ───
    const _modelMax = VID_MODEL_MAX_DUR[model] || 10;
    if(duration > _modelMax) {
      await _vidChainedPipeline(uid, finalPrompt, model, ar, quality, duration, sf, ef, rv, au, _vidStartTime);
      return;
    }
    ` + ANCHOR2;
const count2 = html.split(ANCHOR2).length - 1;
console.log('Patch2 anchor matches:', count2);
if (count2 === 1) {
  html = html.replace(ANCHOR2, REPLACEMENT2);
  console.log('Patch2 OK: chained pipeline check inserted');
} else {
  console.log('ERROR patch2 - anchor not found, trying alternate...');
  // Try without the newline
  const ANCHOR2b = 'const body = {';
  // Find it in context around 490806
  const idx = html.indexOf(ANCHOR2b, 490700);
  console.log('Alternate anchor at:', idx);
  if (idx > 0 && idx < 491100) {
    const before = html.slice(0, idx);
    const after = html.slice(idx);
    html = before + `// ─── Chained pipeline for long videos ───\n    const _modelMax = VID_MODEL_MAX_DUR[model] || 10;\n    if(duration > _modelMax) {\n      await _vidChainedPipeline(uid, finalPrompt, model, ar, quality, duration, sf, ef, rv, au, _vidStartTime);\n      return;\n    }\n    ` + after;
    console.log('Patch2 OK via position insertion');
  } else {
    console.log('ERROR - could not insert patch2');
    process.exit(1);
  }
}

// ── Patch 3: Replace the multi-shot jobIds handling with simple single-shot ──
const OLD_MULTI = `if(d.jobId) {
      if(d.jobIds && d.jobIds.length > 1) {
        // Multi-shot: track all segments, assemble seamless player when all done
        const tmrMx = document.getElementById(uid+'-timer');
        if(tmrMx) tmrMx.textContent = \`â▱ Preparando video Â· \${d.jobIds.length} partes...\`;
        window['_vidSegUrls_'+uid] = new Array(d.jobIds.length).fill(null);
        window['_vidSegTotal_'+uid] = d.jobIds.length;
        window['_vidSegDone_'+uid] = 0;
        d.jobIds.forEach((jid, i) => _vidPollJob(jid, uid, 0, _vidStartTime, i, d.jobIds.length));
      } else {
        _vidPollJob(d.jobId, uid, 0, _vidStartTime);
      }
    }`;

const NEW_SINGLE = `if(d.jobId) {
      // Single segment — chained pipeline handles multi-segment videos above
      _vidPollJob(d.jobId, uid, 0, _vidStartTime);
    }`;

// Use character-based replacement since the string has encoded chars
const idx3 = html.indexOf('if(d.jobId) {\n      if(d.jobIds && d.jobIds.length > 1)');
console.log('Patch3 multi-shot block at:', idx3);
if (idx3 > 0) {
  // Find the closing } of this if block
  // Count from idx3: need to find the matching close after the else { } block
  let depth = 0;
  let end3 = idx3;
  for (let i = idx3; i < html.length; i++) {
    if (html[i] === '{') depth++;
    else if (html[i] === '}') {
      depth--;
      if (depth === 0) { end3 = i + 1; break; }
    }
  }
  console.log('Patch3 block end at:', end3);
  const removed = html.slice(idx3, end3);
  console.log('Removing:', removed.slice(0, 100), '...');
  html = html.slice(0, idx3) + NEW_SINGLE + html.slice(end3);
  console.log('Patch3 OK: multi-shot replaced with single-shot');
} else {
  console.log('ERROR patch3 - multi-shot block not found');
  process.exit(1);
}

// ── Patch 4: Also fix the auth-retry multi-shot block ──
const retryMulti = "if(d2.jobIds && d2.jobIds.length > 1) {\n            window['_vidSegUrls_'+uid] = new Array(d2.jobIds.length";
const idx4 = html.indexOf(retryMulti);
console.log('Patch4 retry multi-shot at:', idx4);
if (idx4 > 0) {
  // Find the outer if(d2.jobId) block that contains this
  // Look backwards for 'if(d2.jobId)'
  const retryStart = html.lastIndexOf('if(d2.jobId)', idx4);
  console.log('Patch4 retry if block starts at:', retryStart);
  if (retryStart > 0) {
    let depth4 = 0;
    let end4 = retryStart;
    for (let i = retryStart; i < html.length; i++) {
      if (html[i] === '{') depth4++;
      else if (html[i] === '}') {
        depth4--;
        if (depth4 === 0) { end4 = i + 1; break; }
      }
    }
    const old4 = html.slice(retryStart, end4);
    const new4 = `if(d2.jobId) {\n          _vidPollJob(d2.jobId, uid, 0, _vidStartTime);\n          return;\n        }`;
    html = html.slice(0, retryStart) + new4 + html.slice(end4);
    console.log('Patch4 OK: retry multi-shot simplified');
  }
} else {
  console.log('Patch4 not needed or not found (OK)');
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('All patches applied. Done.');
