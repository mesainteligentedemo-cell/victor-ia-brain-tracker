# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

old = (
    "function newClientOpen(){_editingClientId=null;const sh=document.getElementById('m-new-client');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Nuevo cliente';"
    "sh.querySelector('.btn-full').textContent='Crear cliente';"
    "['nc-nombre','nc-empresa','nc-tipo'].forEach(fid=>{const el=document.getElementById(fid);if(el)el.value='';});"
    "const st=document.getElementById('nc-etapa');if(st)st.value='prospecto';showSheet(sh);}"
)
new = (
    "function newClientOpen(){_editingClientId=null;const sh=document.getElementById('m-new-client');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Nuevo cliente';"
    "sh.querySelector('.btn-full').textContent='Crear cliente';"
    "['nc-nombre','nc-empresa','nc-tipo','nc-url'].forEach(fid=>{const el=document.getElementById(fid);if(el)el.value='';});"
    "const st=document.getElementById('nc-etapa');if(st)st.value='prospecto';"
    "const vl=document.getElementById('nc-valor');if(vl)vl.value='';"
    "const mn=document.getElementById('nc-moneda');if(mn)mn.value='MXN';"
    "showSheet(sh);}"
)

if old in content:
    content = content.replace(old, new, 1)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print('OK: newClientOpen updated')
else:
    print('FAIL: string not found')
    import re
    m = re.search(r'function newClientOpen\(\)\{[^\n]+', content)
    if m:
        print(repr(m.group()[:300]))
