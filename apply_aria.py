import re

# Leer archivo
with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Reemplazos básicos con sed-like patterns
replacements = [
    # SVG aria-hidden en buttons del sidebar
    ('<svg width="16" height="16" fill="none" viewBox="0 0 16 16"><path', 
     '<svg width="16" height="16" fill="none" viewBox="0 0 16 16" aria-hidden="true"><path'),
    
    # Buttons model-pill
    ('<div class="model-pill" onclick="showSheet(\'m-model\')">', 
     '<button class="model-pill" aria-label="Cambiar modelo de IA" onclick="showSheet(\'m-model\')">'),
    
    # Quick chips
    ('<div class="qchip" onclick="qchipSend(\'', 
     '<button class="qchip" aria-label="Enviar consulta" onclick="qchipSend(\''),
    
    # Pills con roles
    ('<div class="pills">', 
     '<div class="pills" role="tablist" aria-label="Filtros de vista">'),
    
    # FAB
    ('<div class="fab" onclick="showScreen(\'s-chat\')">', 
     '<button class="fab" aria-label="Abrir chat" onclick="showScreen(\'s-chat\')">'),
]

for old, new in replacements:
    content = content.replace(old, new)

# Contar cambios
count = len([r for r in replacements if r[0] in content])

# Guardar
with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print(f"✓ {count} patrones aplicados")
