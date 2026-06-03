# coding: utf-8
# Fix Brain Tracker tablet layout + strengthen mobile hamburger on website

path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'
with open(path, 'r', encoding='utf-8') as f:
    c = f.read()

TABLET_CSS = '''
/* ═══ TABLET (600px – 899px) ═══════════════════════ */
@media(min-width:600px) and (max-width:899px){
  /* App fills tablet width */
  #app{max-width:100%!important;margin:0!important;border-radius:0!important}
  /* 2-col grids on tablet */
  .mgrid{grid-template-columns:repeat(2,1fr)!important}
  .ag-grid{grid-template-columns:repeat(2,1fr)!important}
  .studio-grid{grid-template-columns:repeat(2,1fr)!important}
  .trk-kpi{grid-template-columns:repeat(2,1fr)!important}
  .ces-grid{grid-template-columns:repeat(3,1fr)!important}
  /* Larger content padding */
  .sb-body{padding:0 24px 24px!important}
  .nh{padding:12px 24px 12px!important}
  .gh{padding:16px 24px 14px!important}
  .gh-title{font-size:26px!important}
  /* Sheets: max 600px centered */
  .sheet{max-width:580px!important;left:50%!important;transform:translateX(-50%) translateY(100%)!important;border-radius:24px 24px 0 0!important}
  .sheet.open{transform:translateX(-50%) translateY(0)!important}
  /* Overlay: max-width centered */
  #laser-overlay{max-width:580px!important;left:50%!important;transform:translateX(-50%) translateY(100%)!important}
  #laser-overlay.visible{transform:translateX(-50%) translateY(0)!important}
}

/* ═══ MOBILE tweaks (max 599px) ════════════════════ */
@media(max-width:599px){
  #app{border-radius:0!important;max-width:100%!important}
  .sb-body{padding:0 14px 16px!important}
}
'''

MARKER = '/* TABLET_RESPONSIVE */'
if MARKER in c:
    print('Already patched')
else:
    # Insert before the last </style>
    style_pos = c.rfind('</style>')
    if style_pos > -1:
        c = c[:style_pos] + '\n' + MARKER + '\n' + TABLET_CSS + '\n</style>' + c[style_pos+8:]
        with open(path, 'w', encoding='utf-8') as f:
            f.write(c)
        print('OK: Brain Tracker tablet CSS added')
    else:
        print('FAIL: no </style>')
