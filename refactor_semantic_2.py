#!/usr/bin/env python3
"""
Segunda fase de refactorización semántica:
- Cambiar nav id="deskbar" a nav existente
- Agregar aria-labels a elementos interactivos
- Cambiar divs estructura principales a section
- Agregar headings jerárquicos donde falta
"""

import re
from pathlib import Path

def refactor_secondary(file_path):
    """Segunda fase de refactorización"""

    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. DESKBAR ya es nav, pero mejorar
    content = re.sub(
        r'<nav id="deskbar">',
        '<nav id="deskbar" role="navigation" aria-label="Navegacion lateral de escritorio">',
        content
    )

    # 2. Brand identity overlays → aria-hidden
    content = re.sub(
        r'<!-- Brand identity overlays -->\n<div id="via-noise"></div>',
        '<!-- Brand identity overlays -->\n<div id="via-noise" aria-hidden="true"></div>',
        content
    )
    content = re.sub(
        r'<div id="via-spotlight"></div>',
        '<div id="via-spotlight" aria-hidden="true"></div>',
        content
    )

    # 3. SPLASH screen → aria-hidden (es decorativo)
    content = re.sub(
        r'<!-- SPLASH -->\n<div id="splash">',
        '<!-- SPLASH (decorativo) -->\n<div id="splash" aria-hidden="true" role="presentation">',
        content
    )

    # 4. HEADER meta-nav
    content = re.sub(
        r'<!-- Meta Nav: App Switcher -->\n    <div class="bth-meta-nav">',
        '<!-- Meta Nav: App Switcher -->\n    <nav class="bth-meta-nav" role="navigation" aria-label="Selector de aplicaciones">',
        content
    )
    # Agregar closing tag correcto
    content = re.sub(
        r'(</button>\s*</div>\s*<!-- Meta Nav close -->)',
        r'</nav><!-- Meta Nav close -->',
        content,
        count=1
    )

    # 5. Right Controls → toolbar
    content = re.sub(
        r'<!-- Right Controls -->\n    <div class="bth-controls">',
        '<!-- Right Controls -->\n    <div class="bth-controls" role="toolbar" aria-label="Controles de busqueda y tema">',
        content
    )

    # 6. Botones con title → agregar aria-label
    content = re.sub(
        r'<button class="bth-search-btn" onclick="toggleSearch\(\)" title="Buscar">',
        '<button class="bth-search-btn" onclick="toggleSearch()" title="Buscar" aria-label="Buscar">',
        content
    )
    content = re.sub(
        r'<button class="bth-theme-btn" onclick="toggleTheme\(\)" title="Cambiar tema">',
        '<button class="bth-theme-btn" onclick="toggleTheme()" title="Cambiar tema" aria-label="Cambiar tema">',
        content
    )

    # 7. FAB (Floating Action Button) → button con aria-label
    content = re.sub(
        r'<div class="fab" onclick="showScreen\(\'s-chat\'\)">',
        '<button class="fab" onclick="showScreen(\'s-chat\')" aria-label="Nuevo mensaje">',
        content
    )
    content = re.sub(
        r'(</svg>)\n    </div>\n    </div>\n\n  <!-- ════ PUSH: PROYECTO DETAIL',
        r'\1\n    </button>\n    </div>\n\n  <!-- ==== PUSH: PROYECTO DETAIL',
        content
    )

    # 8. Pills/filters → aria-label
    content = re.sub(
        r'<div class="pill on" onclick="filterHome\(\'dashboard\',this\)">',
        '<button class="pill on" onclick="filterHome(\'dashboard\',this)" aria-pressed="true">',
        content
    )
    content = re.sub(
        r'<div class="pill" onclick="filterHome\(\'',
        '<button class="pill" onclick="filterHome(\'',
        content
    )

    # 9. Cerrar pills
    content = re.sub(
        r'(Inicio|Actividad|CRM)</div>\n    <div class="pills">',
        r'\1</button>\n    <div class="pills">',
        content
    )

    # 10. Creative Suite CTAs → buttons (cs-tiles)
    content = re.sub(
        r'<div class="cs-tile" onclick="',
        '<button class="cs-tile" onclick="',
        content
    )
    content = re.sub(
        r'(</div>)\n      </div>\n      <div class="cs-tile"',
        r'\1\n      </button>\n      <button class="cs-tile"',
        content
    )
    # Last cs-tile closing
    content = re.sub(
        r'(Studio</div>\n        <div class="cs-label">Estudio IA</div>)\n      </div>\n    </div>',
        r'\1\n      </button>\n    </div>',
        content
    )

    # 11. vib-bg (visual background) → aria-hidden
    content = re.sub(
        r'<div id="vib-bg" aria-hidden="true">',
        '<div id="vib-bg" aria-hidden="true" role="presentation">',
        content
    )

    # 12. Model pill
    content = re.sub(
        r'<div class="model-pill" onclick="showSheet\(\'m-model\'\)">',
        '<button class="model-pill" onclick="showSheet(\'m-model\')" aria-label="Cambiar modelo">',
        content
    )

    return content

if __name__ == '__main__':
    file_path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

    print("Iniciando segunda fase de refactorizacion...")
    refactored = refactor_secondary(file_path)

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(refactored)

    print("[OK] Segunda fase completada")
    print("Cambios aplicados:")
    print("  - Elementos decorativos -> aria-hidden")
    print("  - Meta-nav y controls -> nav/toolbar")
    print("  - Buttons -> aria-label")
    print("  - Pills/filters -> buttons con aria-pressed")
    print("  - FAB -> button")
    print("  - Tiles -> buttons")
