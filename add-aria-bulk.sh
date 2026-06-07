#!/bin/bash
FILE="index.html"

# Reemplazar buttons con aria-label y aria-expanded en search
sed -i 's/<button class="bth-search-btn" onclick="toggleSearch()" title="Buscar">/<button class="bth-search-btn" aria-label="Abrir búsqueda" aria-expanded="false" onclick="toggleSearch()" title="Buscar">/g' "$FILE"

# Theme button con aria-label y aria-pressed
sed -i 's/<button class="bth-theme-btn" onclick="toggleTheme()" title="Cambiar tema">/<button class="bth-theme-btn" aria-label="Cambiar tema (oscuro\/claro)" aria-pressed="true" onclick="toggleTheme()" title="Cambiar tema">/g' "$FILE"

# Pills con role="button" y aria-pressed
sed -i 's/<div class="pill on" onclick="filterHome/<div class="pill on" role="button" tabindex="0" aria-pressed="true" onclick="filterHome/g' "$FILE"
sed -i 's/<div class="pill" onclick="filterHome/<div class="pill" role="button" tabindex="0" aria-pressed="false" onclick="filterHome/g' "$FILE"

# Inputs con aria-label
sed -i 's/<textarea id="chat-input" rows="1" placeholder="¿Qué hacemos hoy?" onkeydown="chatKey(event)" oninput="autoResize(this)"><\/textarea>/<textarea id="chat-input" aria-label="Ingresa tu pregunta o instrucción" rows="1" placeholder="¿Qué hacemos hoy?" onkeydown="chatKey(event)" oninput="autoResize(this)"><\/textarea>/g' "$FILE"

# SVG icons aria-hidden
sed -i 's/<svg width="16" height="16" viewBox="0 0 16 16" fill="none"></<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"></g' "$FILE"
sed -i 's/<svg width="18" height="18" viewBox="0 0 18 18" fill="none"></<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"></g' "$FILE"

echo "✓ Aria attributes agregados exitosamente"
