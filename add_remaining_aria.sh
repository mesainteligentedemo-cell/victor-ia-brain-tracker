#!/bin/bash
FILE="index.html"

# Add aria-label to all buttons with onclick that don't have it yet
sed -i 's/<button onclick="goBack/<button aria-label="Volver" onclick="goBack/g' "$FILE"
sed -i 's/<button class="nb"/<button class="nb" aria-label="Acion"/g' "$FILE"
sed -i 's/<button onclick="toggleSearch/<button aria-label="Buscar" onclick="toggleSearch/g' "$FILE"

# Add role="button" to divs that act as buttons
sed -i 's/<div class="cs-tile"/<div class="cs-tile" role="button" tabindex="0"/g' "$FILE"
sed -i 's/<div class="mtile"/<div class="mtile" role="button" tabindex="0"/g' "$FILE"

# Add role="status" to status containers
sed -i 's/<div class="credits"/<div class="credits" role="status"/g' "$FILE"

# Add aria-live to message containers
sed -i 's/<div class="msgs" id="chat-msgs"/<div class="msgs" id="chat-msgs" aria-live="polite"/g' "$FILE"

# Add role to sidebars and overlays
sed -i 's/<div id="artifact-panel">/<div id="artifact-panel" role="complementary" aria-label="Panel de artefacto"/g' "$FILE"

# Count result
TOTAL=$(grep -o 'aria-[a-z-]*=' "$FILE" | wc -l)
echo "Total aria attributes: $TOTAL"
