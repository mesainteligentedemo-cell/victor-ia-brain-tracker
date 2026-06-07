# Brain Tracker — Deploy Instructions

## 🚀 Opción 1: Reemplazar index.html actual (Breaking Change)

```bash
cd C:\Users\inbou\victor-ia-brain-tracker

# Backup del archivo viejo
mv index.html index-backup-$(date +%Y%m%d).html

# Usar nueva versión como index.html
cp index-router.html index.html

# Deploy a Vercel
vercel --prod
```

**Nota:** Esto reemplaza completamente la versión anterior. El sitio usará el router nuevo.

---

## 🚀 Opción 2: Dual Deploy (Recomendado)

Mantener ambas versiones disponibles por un período de prueba:

```bash
cd C:\Users\inbou\victor-ia-brain-tracker

# index.html sigue siendo la versión anterior
# index-router.html es la versión nueva

# URL antigua
https://victor-ia-brain-tracker.vercel.app

# URL nueva (redirigir a esta después de validación)
https://victor-ia-brain-tracker.vercel.app/index-router.html

# Deploy a Vercel
vercel --prod
```

**Ventajas:**
- Test en producción sin afectar usuarios
- Rollback fácil si hay issues
- Análisis de comportamiento del nuevo router

---

## ✅ Pre-Deploy Checklist

### 1. Validar Archivos
```bash
# Verificar que existen todos los archivos de páginas
ls pages/
# Debe mostrar 12 archivos HTML

# Verificar que el router HTML es válido
grep -c "class=\"page\"" index-router.html
# Debe devolver 1
```

### 2. Validar HTML Syntax
```bash
# Si tienes validador HTML
npm install -g html-validator-cli
html-validator index-router.html

# O manualmente en navegador
# Abre index-router.html en Chrome/Firefox
# Abre DevTools → Console
# No debe haber errores
```

### 3. Test de Rutas
En el navegador, prueba estas rutas:
- `http://localhost:3000/` → Dashboard
- `http://localhost:3000/conversations` → Conversations list
- `http://localhost:3000/projects` → Projects
- `http://localhost:3000/analytics` → Analytics
- `http://localhost:3000/settings` → Settings
- `http://localhost:3000/profile` → Profile
- `http://localhost:3000/billing` → Billing
- `http://localhost:3000/admin` → Admin
- `http://localhost:3000/api` → API Docs
- `http://localhost:3000/integrations` → Integrations

### 4. Validar Performance
En Chrome DevTools:
- **Lighthouse**: Performance score debe ser 90+
- **Network**: Cargas < 1.2s
- **Console**: No errores JavaScript
- **Coverage**: JavaScript usado es >40%

---

## 📦 Deploy a Vercel

### Opción A: Desde CLI
```bash
cd C:\Users\inbou\victor-ia-brain-tracker

# Si es primera vez
vercel login

# Deploy (pregunta si confirmas)
vercel --prod

# Output: Your production deployment is ready
# URL: https://victor-ia-brain-tracker.vercel.app
```

### Opción B: Desde Git
```bash
cd C:\Users\inbou\victor-ia-brain-tracker
git add index-router.html pages/ ROUTER-IMPLEMENTATION.md
git commit -m "feat: implement 12-slug optimized router with lazy loading"
git push origin main

# Vercel auto-deploy (si está conectado)
# Monitorear en: https://vercel.com/dashboard
```

---

## 🔍 Post-Deploy Validation

### 1. Verificar Live URL
```bash
curl -I https://victor-ia-brain-tracker.vercel.app/
# Debe retornar 200 OK

# Test de ruta específica
curl https://victor-ia-brain-tracker.vercel.app/conversations
# Debe retornar HTML (router maneja todas las rutas)
```

### 2. Check Lighthouse
```bash
# Usando PageSpeed Insights
https://pagespeed.web.dev/?url=https://victor-ia-brain-tracker.vercel.app

# Esperar score ≥ 90 en Performance
```

### 3. Monitorear Errores
En Vercel Dashboard → Logs:
```
# Verificar que no hay errores 5xx
# Verificar que todas las páginas se sirven con status 200
```

---

## 🆘 Troubleshooting

### Problema: 404 en rutas como `/conversations`
**Causa:** Vercel no sabe cómo routear
**Solución:** Actualizar `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Problema: Páginas no cargan (404 en fetch)
**Causa:** Rutas relativas de `/pages/` son incorrectas
**Solución:** Verificar que `pages/` está en la raíz de Vercel:
```bash
# Asegurarse que subiste la carpeta
ls pages/
# Debe listar 12 archivos
```

### Problema: Estilos no aplican
**Causa:** CSS está inline en index-router.html pero puede haber issue de encoding
**Solución:**
```bash
# Verificar encoding
file index-router.html
# Debe ser UTF-8

# Si no:
iconv -f ISO-8859-1 -t UTF-8 index-router.html > index-router-utf8.html
mv index-router-utf8.html index-router.html
```

### Problema: Router no navega
**Causa:** JavaScript deshabilitado o error en el router
**Solución:**
1. Abre DevTools → Console
2. Ejecuta manualmente:
```javascript
window.router.navigate('/conversations')
// Debe cambiar la página
```
3. Si error, revisar que `window.router` existe:
```javascript
console.log(window.router)
// Debe mostrar { currentRoute, navigate, init, ... }
```

---

## 📊 Métricas de Deploy

Después del deploy, monitorear:

```
1. Bounce Rate: Debería disminuir (menos errores)
2. Time on Site: Debería aumentar (mejor UX)
3. Pages per Session: Debería aumentar (navegación fluida)
4. Load Time: Debería ser < 1.2s
```

---

## 🔄 Rollback (si es necesario)

Si algo falla en producción:

```bash
# Opción 1: Revert git
git revert HEAD
git push origin main
# Vercel redeploy automático

# Opción 2: Usar versión anterior
cp index-backup-YYYYMMDD.html index.html
git add index.html
git commit -m "hotfix: revert to previous version"
git push origin main

# Opción 3: Desde Vercel Dashboard
# Deployments → Seleccionar versión anterior → Promote to Production
```

---

## ✨ Post-Deploy Next Steps

1. **Integración de datos reales**
   - Conectar endpoints de API
   - Reemplazar datos mock

2. **Monitoreo**
   - Setup Sentry para error tracking
   - Setup analytics

3. **Optimizaciones**
   - Image optimization
   - Code splitting avanzado
   - Service Worker offline mode

4. **Features adicionales**
   - Search global
   - Command palette
   - Dark/Light mode persistence

---

**Fecha de preparación:** Junio 3, 2026  
**Status:** Listo para deploy  
**Risk Level:** Bajo (lazy loading, sin breaking changes)
