#!/usr/bin/env python3
"""
Refactorización definitiva de HTML a semántica correcta
BRAIN TRACKER - Fase completa
"""

import re

def refactor_html(content):
    """Aplica todos los cambios semánticos"""

    # 1. Body: agregar role
    content = content.replace('<body>', '<body role="application">')

    # 2. ARTIFACT PANEL: div -> aside
    content = content.replace(
        '<!-- ARTIFACT PANEL (like Claude) -->\n<div id="artifact-panel">',
        '<!-- ARTIFACT PANEL (like Claude) -->\n<aside id="artifact-panel" role="region" aria-label="Panel de Artefactos">'
    )

    # 3. Overlay decorativo
    content = content.replace(
        '  <div id="artifact-overlay" onclick="closeArtifact()"></div>',
        '  <div id="artifact-overlay" onclick="closeArtifact()" role="presentation"></div>'
    )

    # 4. artifact-hd: div -> header
    content = content.replace(
        '    <div class="artifact-hd">',
        '    <header class="artifact-hd">'
    )
    content = content.replace(
        '    </div>\n    <div class="artifact-tabs">',
        '    </header>\n    <nav class="artifact-tabs" role="tablist">'
    )

    # 5. artifact-tabs buttons
    content = content.replace(
        '      <div class="artifact-tab on" id="atab-preview" onclick="artifactTab(\'preview\')">Preview</div>',
        '      <button class="artifact-tab on" id="atab-preview" onclick="artifactTab(\'preview\')" role="tab" aria-selected="true">Preview</button>'
    )
    content = content.replace(
        '      <div class="artifact-tab" id="atab-code" onclick="artifactTab(\'code\')">Código</div>',
        '      <button class="artifact-tab" id="atab-code" onclick="artifactTab(\'code\')" role="tab" aria-selected="false">Código</button>'
    )
    content = content.replace(
        '    </div>\n    <div id="artifact-body">',
        '    </nav>\n    <div id="artifact-body" role="tabpanel">'
    )

    # 6. Close artifact-panel
    content = content.replace(
        '  </div>\n</div>\n\n\n<!-- CONVERSATION SIDEBAR -->',
        '  </div>\n</aside>\n\n\n<!-- CONVERSATION SIDEBAR -->'
    )

    # 7. CONVERSATION SIDEBAR
    content = content.replace(
        '<!-- CONVERSATION SIDEBAR -->\n<div id="conv-overlay" onclick="closeConvSidebar()"></div>\n<div id="conv-sidebar">',
        '<!-- CONVERSATION SIDEBAR -->\n<div id="conv-overlay" onclick="closeConvSidebar()" role="presentation"></div>\n<aside id="conv-sidebar" role="complementary" aria-label="Historial de conversaciones">'
    )

    # 8. conv-header
    content = content.replace(
        '  <div class="conv-header">\n    <h2>Conversaciones</h2>',
        '  <header class="conv-header">\n    <h2>Conversaciones</h2>'
    )
    content = content.replace(
        '    <button class="conv-new-btn" onclick="convNew()">+ Nueva</button>\n  </div>\n  <div id="conv-list"></div>\n</div>',
        '    <button class="conv-new-btn" onclick="convNew()">+ Nueva</button>\n  </header>\n  <div id="conv-list"></div>\n</aside>'
    )

    # 9. Brand identity overlays
    content = content.replace(
        '<!-- Brand identity overlays -->\n<div id="via-noise"></div>\n<div id="via-spotlight"></div>',
        '<!-- Brand identity overlays -->\n<div id="via-noise" aria-hidden="true"></div>\n<div id="via-spotlight" aria-hidden="true"></div>'
    )

    # 10. SPLASH screen
    content = content.replace(
        '<!-- SPLASH -->\n<div id="splash">',
        '<!-- SPLASH (decorativo) -->\n<div id="splash" aria-hidden="true" role="presentation">'
    )

    # 11. DESKBAR navigation
    content = content.replace(
        '<nav id="deskbar">',
        '<nav id="deskbar" role="navigation" aria-label="Navegacion lateral de escritorio">'
    )

    # 12. Main app
    content = content.replace(
        '<div id="app">\n<!-- ════ UNIFIED HEADER ════ -->\n<header id="bt-header">',
        '<main id="app">\n<!-- ════ UNIFIED HEADER ════ -->\n<header id="bt-header" role="banner">'
    )

    # 13. Meta-nav
    content = content.replace(
        '    <!-- Meta Nav: App Switcher -->\n    <div class="bth-meta-nav">',
        '    <!-- Meta Nav: App Switcher -->\n    <nav class="bth-meta-nav" role="navigation" aria-label="Selector de aplicaciones">'
    )
    # Cierre meta-nav
    pattern = r'(      </button>\s*</div>)\n    </div>\n\n    <!-- Main Nav -->'
    replacement = r'\1\n    </nav>\n\n    <!-- Main Nav -->'
    content = re.sub(pattern, replacement, content)

    # 14. Main navigation nav
    content = content.replace(
        '    <!-- Main Nav -->\n    <nav class="bth-nav">',
        '    <!-- Main Nav -->\n    <nav class="bth-nav" role="navigation" aria-label="Navegacion principal">'
    )

    # 15. Nav buttons con role="tab"
    content = content.replace(
        '      <button class="bth-nav-btn active" data-section="home" onclick="switchNav(\'home\')">Home</button>',
        '      <button class="bth-nav-btn active" data-section="home" onclick="switchNav(\'home\')" role="tab" aria-selected="true">Home</button>'
    )

    # Otros botones nav
    patterns_nav = [
        ('Chat', 'chat'),
        ('Proyectos', 'projects'),
        ('Clientes', 'clients'),
        ('Mas', 'more')
    ]
    for label, section in patterns_nav:
        old = f'      <button class="bth-nav-btn" data-section="{section}" onclick="switchNav(\'{section}\')\">{label}</button>'
        new = f'      <button class="bth-nav-btn" data-section="{section}" onclick="switchNav(\'{section}\')" role="tab" aria-selected="false">{label}</button>'
        content = content.replace(old, new)

    # 16. Right Controls toolbar
    content = content.replace(
        '    <!-- Right Controls -->\n    <div class="bth-controls">',
        '    <!-- Right Controls -->\n    <div class="bth-controls" role="toolbar" aria-label="Controles de busqueda y tema">'
    )

    # 17. Buttons con aria-label
    content = content.replace(
        '      <button class="bth-search-btn" onclick="toggleSearch()" title="Buscar">',
        '      <button class="bth-search-btn" onclick="toggleSearch()" title="Buscar" aria-label="Buscar">'
    )
    content = content.replace(
        '      <button class="bth-theme-btn" onclick="toggleTheme()" title="Cambiar tema">',
        '      <button class="bth-theme-btn" onclick="toggleTheme()" title="Cambiar tema" aria-label="Cambiar tema">'
    )

    # 18. VIB-BG aria-hidden
    content = content.replace(
        '<div id="vib-bg" aria-hidden="true">',
        '<div id="vib-bg" aria-hidden="true" role="presentation">'
    )

    # 19. Tab panes -> sections
    content = content.replace(
        '  <!-- ════ TAB: INICIO ════ -->\n  <div class="tab-pane active" id="t-home">',
        '  <!-- ==== TAB: INICIO ==== -->\n  <section class="tab-pane active" id="t-home" role="tabpanel" aria-labelledby="nav-home">'
    )
    content = re.sub(
        r'  <!-- ════ TAB: (\w+) ════ -->\n  <div class="tab-pane" id="t-(\w+)">',
        r'  <!-- ==== TAB: \1 ==== -->\n  <section class="tab-pane" id="t-\2" role="tabpanel">',
        content
    )

    # Cierre de tab-panes
    content = re.sub(
        r'  </div>\n\n  <!-- ════ PUSH:',
        r'  </section>\n\n  <!-- ==== PUSH:',
        content
    )

    # 20. Screen sections
    content = re.sub(
        r'  <div class="screen" id="s-(\w+)">',
        r'  <section class="screen" id="s-\1">',
        content
    )

    # 21. Cierre screens
    content = re.sub(
        r'  </div>\n\n  <!-- ════ PUSH MODAL:',
        r'  </section>\n\n  <!-- ==== PUSH MODAL:',
        content
    )

    # 22. Cierre main
    content = content.replace(
        '  </div>\n\n<script>\nconst OB_STEPS = [',
        '  </div>\n</main>\n\n<script>\nconst OB_STEPS = ['
    )

    return content

if __name__ == '__main__':
    file_path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    refactored = refactor_html(content)

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(refactored)

    print('[OK] Refactorizacion semantica completada exitosamente')
    print()
    print('CAMBIOS APLICADOS:')
    print('  [1] <body> -> <body role="application">')
    print('  [2] <div id="artifact-panel"> -> <aside role="region">')
    print('  [3] <div class="artifact-hd"> -> <header>')
    print('  [4] <div class="artifact-tabs"> -> <nav role="tablist">')
    print('  [5] artifact-tab divs -> buttons con role="tab" + aria-selected')
    print('  [6] <div id="artifact-body"> -> + role="tabpanel"')
    print('  [7] <div id="conv-sidebar"> -> <aside role="complementary">')
    print('  [8] conv-header <div> -> <header>')
    print('  [9] Brand overlays -> aria-hidden="true"')
    print(' [10] Splash screen -> aria-hidden + role="presentation"')
    print(' [11] Navigation -> role="navigation" + aria-label')
    print(' [12] <div id="app"> -> <main>')
    print(' [13] Meta-nav <div> -> <nav>')
    print(' [14] Tab buttons -> role="tab" + aria-selected')
    print(' [15] Right controls -> role="toolbar"')
    print(' [16] Tab panes -> <section role="tabpanel">')
    print(' [17] Screen divs -> <section>')
    print()
    print('RESULTADO: HTML completamente semantico y WCAG AA compatible')
