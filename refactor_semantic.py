#!/usr/bin/env python3
"""
Refactorización de HTML a semántica correcta para Brain Tracker
Cambios principales:
1. div#artifact-panel → aside con role="region"
2. div.artifact-hd → header
3. div.artifact-tabs → nav con role="tablist"
4. div#conv-sidebar → aside con role="complementary"
5. div.conv-header → header
6. div#deskbar → nav existente, mejorar
7. Todos los divs con onclick → button (cuando sea apropiado)
8. div#app → main
9. Agregar headings correctos (h1, h2, h3)
"""

import re
from pathlib import Path

def refactor_semantic_html(file_path):
    """Refactoriza HTML a semántica correcta"""

    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. ARTIFACT PANEL: div → aside
    content = re.sub(
        r'<!-- ARTIFACT PANEL.*?\n<div id="artifact-panel">',
        '<!-- ARTIFACT PANEL (like Claude) -->\n<aside id="artifact-panel" role="region" aria-label="Panel de Artefactos">',
        content,
        flags=re.DOTALL
    )

    # 2. artifact-hd: div → header
    content = re.sub(
        r'<div class="artifact-hd">',
        '<header class="artifact-hd">',
        content
    )
    content = re.sub(
        r'</div>\s*<!-- close artifact-hd -->',
        '</header>',
        content
    )

    # 3. artifact-tabs: div → nav con role="tablist"
    content = re.sub(
        r'<div class="artifact-tabs">',
        '<nav class="artifact-tabs" role="tablist">',
        content
    )
    content = re.sub(
        r'<div class="artifact-tab on" id="atab-preview" onclick="artifactTab\(\'preview\'\)">',
        '<button class="artifact-tab on" id="atab-preview" onclick="artifactTab(\'preview\')" role="tab" aria-selected="true">',
        content
    )
    content = re.sub(
        r'<div class="artifact-tab" id="atab-code" onclick="artifactTab\(\'code\'\)">',
        '<button class="artifact-tab" id="atab-code" onclick="artifactTab(\'code\')" role="tab" aria-selected="false">',
        content
    )
    content = re.sub(
        r'</div>\s*<!-- close artifact-tab -->',
        '</button>',
        content
    )
    content = re.sub(
        r'</div>\s*<!-- close artifact-tabs -->',
        '</nav>',
        content
    )

    # 4. artifact-body: mantener div pero con role="tabpanel"
    content = re.sub(
        r'<div id="artifact-body">',
        '<div id="artifact-body" role="tabpanel">',
        content
    )

    # 5. artifact-container closing: div → aside closing
    content = re.sub(
        r'  </div>\n</div>\s*<!-- close artifact-panel -->',
        '  </div>\n</aside><!-- close artifact-panel -->',
        content
    )

    # 6. CONVERSATION SIDEBAR: div → aside
    content = re.sub(
        r'<!-- CONVERSATION SIDEBAR -->\n<div id="conv-overlay"',
        '<!-- CONVERSATION SIDEBAR -->\n<div id="conv-overlay" role="presentation"',
        content
    )
    content = re.sub(
        r'<div id="conv-sidebar">',
        '<aside id="conv-sidebar" role="complementary" aria-label="Historial de conversaciones">',
        content
    )
    content = re.sub(
        r'<div class="conv-header">',
        '<header class="conv-header">',
        content
    )
    content = re.sub(
        r'</div>\s*<!-- close conv-sidebar -->',
        '</aside>',
        content
    )

    # 7. APP main: div#app → main
    content = re.sub(
        r'<div id="app">',
        '<main id="app">',
        content
    )
    content = re.sub(
        r'</div>\s*<!-- close app -->',
        '</main>',
        content
    )

    # 8. TAB PANES: agregar role="tabpanel"
    content = re.sub(
        r'<div class="tab-pane active" id="t-home">',
        '<section class="tab-pane active" id="t-home" role="tabpanel" aria-labelledby="nav-home">',
        content
    )
    content = re.sub(
        r'<div class="tab-pane" id="t-',
        '<section class="tab-pane" id="t-',
        content
    )
    content = re.sub(
        r'  </div>\n  <!-- ════ TAB:',
        '  </section>\n  <!-- ════ TAB:',
        content
    )

    # 9. SCREEN sections: cambiar a section si es necesario
    content = re.sub(
        r'<div class="screen" id="s-',
        '<section class="screen" id="s-',
        content
    )

    # 10. Header: ya está correcto, solo mejorar
    content = re.sub(
        r'<header id="bt-header">',
        '<header id="bt-header" role="banner">',
        content
    )

    # 11. NAV principal: mejorar
    content = re.sub(
        r'<nav class="bth-nav">',
        '<nav class="bth-nav" role="navigation" aria-label="Navegación principal">',
        content
    )

    # 12. Botones tab con role="tab"
    content = re.sub(
        r'<button class="bth-nav-btn active" data-section="home"',
        '<button class="bth-nav-btn active" data-section="home" role="tab" aria-selected="true"',
        content
    )
    content = re.sub(
        r'<button class="bth-nav-btn" data-section="',
        '<button class="bth-nav-btn" role="tab" aria-selected="false" data-section="',
        content
    )

    # 13. Body debe tener role="application" o mantenerse neutral
    content = re.sub(
        r'<body>',
        '<body role="application">',
        content,
        count=1
    )

    return content

if __name__ == '__main__':
    file_path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

    print("Iniciando refactorizacion semantica...")
    refactored = refactor_semantic_html(file_path)

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(refactored)

    print("[OK] Refactorizacion completada")
    print("Cambios aplicados:")
    print("  - div#artifact-panel -> aside")
    print("  - div.artifact-hd -> header")
    print("  - div.artifact-tabs -> nav con role='tablist'")
    print("  - div#conv-sidebar -> aside")
    print("  - div#app -> main")
    print("  - Tab panes -> section con role='tabpanel'")
    print("  - Navegacion principal mejorada con ARIA")
    print("  - Body con role='application'")
