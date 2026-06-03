# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

old = "const total=SOFTWARE_BT.reduce((s,x)=>s+x.cost,0);if(t)t.textContent='$'+total.toLocaleString()+' MXN/mes';}"
new = (
    "const customItems=_swCustomLoad();"
    "const sec=document.getElementById('sw-custom-section');"
    "if(sec){"
    "if(customItems.length){"
    "const cc={IA:'#a78bfa',Video:'#f472b6',Audio:'#34d399',Diseño:'#60a5fa',CRM:'#fbbf24',Automatización:'#84cc16',DevOps:'#06b6d4',Social:'#ec4899',Ops:'#fb923c',Creatividad:'#f97316'};"
    "sec.innerHTML='<div style=\"padding:10px 16px 2px\"><span style=\"font-size:10px;color:var(--t3);text-transform:uppercase;letter-spacing:.8px\">Mis herramientas</span></div>'"
    "+'<div class=\"sw-grid-bt\">'+customItems.map(s=>`<div class=\"sw-card-bt\" style=\"position:relative\"><div class=\"sw-name-bt\">${s.name}</div><div class=\"sw-cat-bt\" style=\"color:${cc[s.cat]||'var(--t3)'}\">${s.cat}</div><div class=\"sw-cost-bt\">${s.cost>0?'$'+s.cost.toLocaleString():'Free'}</div><div class=\"sw-type-bt\">${s.type}</div><div style=\"display:flex;gap:4px;margin-top:6px\"><button onclick=\"openSwCustomSheet('${s.id}')\" style=\"flex:1;background:var(--bg3);border:none;border-radius:6px;color:var(--t2);cursor:pointer;font-size:11px;padding:4px\">✏</button><button onclick=\"deleteSwCustom('${s.id}')\" style=\"flex:1;background:var(--bg3);border:none;border-radius:6px;color:var(--t3);cursor:pointer;font-size:11px;padding:4px\">✕</button></div></div>`).join('')+'</div>';"
    "}else{sec.innerHTML='';}"
    "}"
    "const customTotal=customItems.reduce((s,x)=>s+x.cost,0);"
    "const total=SOFTWARE_BT.reduce((s,x)=>s+x.cost,0)+customTotal;"
    "if(t)t.textContent='$'+total.toLocaleString()+' MXN/mes';}"
)

if old in content:
    content = content.replace(old, new, 1)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print('OK: renderSoftwareBt custom items + total updated')
else:
    print('FAIL: string not found')
    import re
    m = re.search(r'const total=SOFTWARE_BT\.reduce.*?MXN/mes', content)
    if m:
        print(repr(content[m.start():m.start()+200]))