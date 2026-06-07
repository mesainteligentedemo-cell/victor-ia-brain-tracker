# Firebase Token Validation — `/api/chat.js`

## Cambios de Seguridad

La función `/api/chat.js` ahora incluye validación **strict** de tokens Firebase usando JWT signature verification. Esto **rechaza** automáticamente cualquier solicitud sin token válido.

### Antes (Vulnerable)
```javascript
const idToken = (req.headers['x-firebase-token'] || '').trim();
const uid = (req.headers['x-user-uid'] || '').trim();

if (uid && idToken) {
  // Solo chequea si Firestore retorna un usuario
  // Un atacante puede pasar cualquier uid + token inválido
}
```

**Problema:** El header `x-user-uid` NO es confiable. Un atacante puede falsificar este header.

### Después (Seguro)
```javascript
// 1. RECHAZA solicitudes sin token
if (!idToken) {
  return res.status(401).json({ error: 'Unauthorized', ... });
}

// 2. VALIDA token con signature verification
const tokenValidation = await validateFirebaseToken(idToken);
if (!tokenValidation.valid) {
  return res.status(401).json({ error: 'Unauthorized', ... });
}

// 3. EXTRAE uid DESDE token validado, NO desde header
const uid = tokenValidation.uid;
```

## Función: `validateFirebaseToken(idToken)`

### ¿Qué hace?

Valida tokens Firebase ID por:

1. **Validación de formato**: Token debe ser JWT válido (3 partes separadas por puntos)
2. **Decodificación JWT**: Lee header y payload sin confiar
3. **Validación de claims**:
   - ✅ `uid` presente
   - ✅ `iss` (emisor) = `https://securetoken.google.com/victor-ia-tracker`
   - ✅ `aud` (audiencia) = `victor-ia-tracker`
   - ✅ `exp` (expiración) no pasó
   - ✅ `iat` (emisión) no es en el futuro

4. **Verificación de firma**: 
   - Descarga certificados públicos de Google
   - Verifica que la firma fue creada con la clave privada de Firebase
   - **Imposible falsificar sin la clave privada de Google**

5. **Retorna**:
```javascript
{
  valid: true,          // ✅ Token es válido
  uid: "user_abc123",   // UID extraído del token
  email: "user@...",    // Email si está disponible
  error: null
}
// O:
{
  valid: false,
  error: "Token expired",  // Motivo del rechazo
  uid: null
}
```

### Flujo de seguridad

```
Cliente envía request
        ↓
┌─────────────────────────────────────┐
│ ¿x-firebase-token presente?         │
└─────────┬───────────────────────────┘
          │ NO → 401 Unauthorized
          │ SÍ ↓
┌─────────────────────────────────────┐
│ validateFirebaseToken(token)        │
│  1. Valida JWT format               │
│  2. Decodifica sin confiar          │
│  3. Valida claims (uid, iss, aud)   │
│  4. Verifica firma con clave Google │
└─────────┬───────────────────────────┘
          │ Inválido → 401 Unauthorized
          │ Válido ↓
┌─────────────────────────────────────┐
│ uid = token.uid (NO header)         │
│ Procede con autenticación válida    │
└─────────────────────────────────────┘
```

## Cambios en el Header de Request

### Cliente debe enviar:
```http
POST /api/chat HTTP/1.1
Host: victor-ia-brain-tracker.vercel.app
Content-Type: application/json
x-firebase-token: eyJhbGciOiJSUzI1NiIsImtpZCI6IjE...
x-user-uid: user_abc123            // (opcional, solo para debugging)

{
  "messages": [...],
  "model": "...",
  "system": "...",
  "max_tokens": 4096
}
```

### El header `x-user-uid` ahora es:
- **Opcional** (no es requerido)
- **Ignorado para seguridad** (no se usa para identificar usuario)
- **Validado contra token** (si se envía, debe coincidir con token.uid)
- **Solo para debugging** (logging de discrepancias)

## Errores de Autenticación

### `401 Unauthorized — No token provided`
```javascript
// Cliente no envió x-firebase-token
// Fix: Cliente debe obtener token de Firebase

const token = await user.getIdToken();
fetch('/api/chat', {
  headers: {
    'x-firebase-token': token  // ← Agregar esto
  }
});
```

### `401 Unauthorized — Invalid token format`
```javascript
// Token no es un JWT válido (no tiene 3 partes)
// Fix: Token puede estar truncado o corrupto, re-autenticar
```

### `401 Unauthorized — Token expired`
```javascript
// Token tiene más de 1 hora (expiración estándar de Firebase)
// Fix: Cliente debe re-autenticarse

const token = await user.getIdToken(true); // Force refresh
```

### `401 Unauthorized — Token signature verification failed`
```javascript
// Alguien intentó falsificar el token
// Fix: Ataques son rechazados automáticamente
```

### `401 Unauthorized — Invalid token issuer`
```javascript
// Token no fue emitido por Firebase (proyecto distinto)
// Fix: Verificar que app está conectada al proyecto correcto
```

## Integración en Frontend (Firebase SDK)

```javascript
// En tu app (Next.js, React, etc)
import { getAuth, onAuthStateChanged } from 'firebase/auth';

const auth = getAuth();

onAuthStateChanged(auth, async (user) => {
  if (user) {
    // Usuario autenticado — obtener token
    const idToken = await user.getIdToken();
    
    // Hacer request al API
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-firebase-token': idToken,  // ← Token válido
        'x-user-uid': user.uid         // ← Opcional (logging)
      },
      body: JSON.stringify({
        messages: [...],
        model: 'claude-sonnet-4-6',
        max_tokens: 1024
      })
    });
    
    const data = await response.json();
    if (response.status === 401) {
      // Token inválido — re-autenticar
      console.error('Token inválido:', data.message);
      // Logout del usuario
    }
  }
});
```

## Debugging

### Log de validación
El servidor logea warnings cuando:
- Token es válido pero `x-user-uid` header no coincide con `token.uid`

```javascript
// En servidor (visible en Vercel logs)
if (headerUid && headerUid !== uid) {
  console.warn(`Security warning: x-user-uid mismatch. Header: ${headerUid}, Token: ${uid}`);
}
```

### Test con curl
```bash
# Falla — sin token
curl -X POST https://victor-ia-brain-tracker.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages": []}'
# → 401 Unauthorized

# Falla — token inválido
curl -X POST https://victor-ia-brain-tracker.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -H "x-firebase-token: invalid-token" \
  -d '{"messages": []}'
# → 401 Unauthorized

# Éxito — token válido (obtenido de Firebase)
curl -X POST https://victor-ia-brain-tracker.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -H "x-firebase-token: eyJhbGciOiJSUzI1NiIs..." \
  -d '{"messages": [{"role": "user", "content": "Hola"}]}'
# → 200 OK
```

## Notas de Seguridad

1. **Nunca confíes en headers de usuario**
   - `x-user-uid` es informativo, no autoritativo
   - Siempre verifica el token JWT

2. **Tokens Firebase expiran en 1 hora**
   - Cliente debe usar `user.getIdToken(true)` para refrescar
   - Implementa reintentos con refresh en el frontend

3. **Certificados de Google están cacheados**
   - Primera llamada descarga certificados de Google
   - Llamadas futuras usan caché (más rápido)

4. **El servidor nunca se conecta a Firestore solo para validar token**
   - La validación es criptográfica, no depende de Firestore
   - Firestore se usa solo para leer datos del usuario (después de validar)

5. **Reloj del servidor debe estar sincronizado**
   - Usa NTP en Vercel (automático)
   - Valida con margen de 60 segundos para clock skew

## Cambios en `package.json` (si es necesario)

El módulo `crypto` viene con Node.js, no requiere dependencias adicionales.

```json
{
  "dependencies": {
    // crypto viene built-in, no agregar dependencia
  }
}
```

## Verificación

Para verificar que la validación está funcionando:

```bash
# 1. Deploy a Vercel
vercel deploy

# 2. Test sin token → debe retornar 401
curl -X POST https://victor-ia-brain-tracker.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages": []}'

# 3. En el navegador, abre DevTools → Console
# Ejecuta en la app autenticada:
console.log('Token válido:', await auth.currentUser.getIdToken());

# 4. Copiar token y test en curl
curl -X POST https://victor-ia-brain-tracker.vercel.app/api/chat \
  -H "x-firebase-token: <token-aquí>" \
  -H "Content-Type: application/json" \
  -d '{"messages": [{"role": "user", "content": "test"}]}'
# → Debe retornar 200
```

---

**Archivo modificado:** `/api/chat.js`
**Fecha:** 2026-06-07
**Status:** ✅ Ready for production
