# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# The dashed card in renderRrhh calls showSheet('m-rrhh-new') — fix to newRrhhOpen()
# We only want to replace the one inside the template literal in renderRrhh (after the join)
old = 'class="card-tap" onclick="showSheet(\'m-rrhh-new\')"><div style="width:40px;height:40px;border-radius:50%;background:var(--bg);border:1px dashed var(--b)'
new = 'class="card-tap" onclick="newRrhhOpen()"><div style="width:40px;height:40px;border-radius:50%;background:var(--bg);border:1px dashed var(--b)'

count = content.count(old)
print(f'Found {count} occurrence(s)')

if count == 1:
    content = content.replace(old, new, 1)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print('Fixed: dashed add-persona card -> newRrhhOpen()')
elif count > 1:
    # Only replace the one inside renderRrhh JS (not HTML placeholder)
    # Find by context: it appears after the join('') in the renderRrhh function
    idx = content.rfind(old)  # use rfind to get last occurrence (in renderRrhh)
    content = content[:idx] + new + content[idx+len(old):]
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f'Fixed (last occurrence): dashed add-persona card -> newRrhhOpen()')
else:
    print('FAIL: string not found')