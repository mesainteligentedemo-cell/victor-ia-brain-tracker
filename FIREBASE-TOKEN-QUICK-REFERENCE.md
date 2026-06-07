# Firebase Token Validation — Quick Reference

## TL;DR (Para el equipo frontend)

### ✅ Lo que cambió
El endpoint `/api/chat` ahora **requiere** un token Firebase válido. Rechaza automáticamente cualquier request sin token.

### 🔄 Cómo actualizar tu cliente (React/Next.js)

**ANTES (sin validación):**
```javascript
fetch('/api/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-user-uid': user.uid  // ❌ No suficiente
  },
  body: JSON.stringify({ messages: [...] })
});
```

**AHORA (con validación):**
```javascript
import { getAuth, onAuthStateChanged } from 'firebase/auth';

const auth = getAuth();
onAuthStateChanged(auth, async (user) => {
  if (user) {
    const token = await user.getIdToken();  // ← Obtener token
    
    fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-firebase-token': token  // ← Nuevo header requerido
      },
      body: JSON.stringify({ messages: [...] })
    });
  }
});
```

---

## Errores y soluciones

| Error | Causa | Solución |
|-------|-------|----------|
| `401 Unauthorized — token required` | No enviaste header `x-firebase-token` | Agregar `'x-firebase-token': await user.getIdToken()` |
| `401 Unauthorized — Invalid token format` | Token corrupto o no es JWT | Re-autenticar: `await user.getIdToken(true)` |
| `401 Unauthorized — Token expired` | Token tiene más de 1 hora | Refrescar: `await user.getIdToken(true)` |
| `401 Unauthorized — Token signature verification failed` | Alguien falsificó el token | Esto es imposible sin la clave privada de Google — rechazado automáticamente |

---

## Ejemplo completo (Next.js)

```typescript
// pages/api/proxy-chat.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { getAuth } from 'firebase-admin/auth';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // 1. Obtener token del cliente
  const idToken = req.headers['x-firebase-token'] as string;
  
  if (!idToken) {
    return res.status(401).json({ error: 'Token required' });
  }

  try {
    // 2. Opcional: Validar token en el servidor (extra seguridad)
    const decodedToken = await getAuth().verifyIdToken(idToken);
    const uid = decodedToken.uid;
    console.log(`Authenticated user: ${uid}`);

    // 3. Forward request a /api/chat con token
    const response = await fetch('https://victor-ia-brain-tracker.vercel.app/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-firebase-token': idToken
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    return res.status(response.status).json(data);

  } catch (error) {
    console.error('Token validation failed:', error);
    return res.status(401).json({ error: 'Invalid token' });
  }
}
```

---

## Ejemplo completo (React)

```javascript
// hooks/useChat.js
import { useAuth } from 'react-firebase-hooks/auth';
import { auth } from '../config/firebase';
import { useState } from 'react';

export function useChat() {
  const [user] = useAuth(auth);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function sendMessage(messages) {
    if (!user) {
      setError('User not authenticated');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Obtener token actualizado
      const idToken = await user.getIdToken();

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-firebase-token': idToken
        },
        body: JSON.stringify({
          messages,
          model: 'claude-sonnet-4-6',
          max_tokens: 1024
        })
      });

      if (response.status === 401) {
        // Token inválido o expirado
        const freshToken = await user.getIdToken(true); // Force refresh
        // Reintentar con token fresco
        return sendMessage(messages);
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      return data;

    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return { sendMessage, loading, error, user };
}
```

---

## Preguntas frecuentes

### P: ¿Puedo seguir usando `x-user-uid`?
**R:** Sí, pero es opcional y solo para debugging. No es usado para autenticación.

### P: ¿El token expira?
**R:** Sí. Firebase tokens expiran en 1 hora. Usa `user.getIdToken(true)` para refrescar.

### P: ¿Qué pasa si el usuario se desloguea?
**R:** El token será inválido. El servidor retornará `401 Unauthorized`. El cliente debe re-autenticar.

### P: ¿Puedo cachear el token?
**R:** No recomendado. Obtén uno nuevo para cada request (Firebase lo optimiza internamente).

### P: ¿El token es sensible?
**R:** **SÍ**. No lo expongas en logs, URLs o código público. Trátalo como una contraseña.

### P: ¿Puedo usar este token en otros servicios?
**R:** El token es específico del proyecto `victor-ia-tracker`. Otros servicios necesitarían sus propios tokens.

---

## Checklist de deployment

- [ ] Frontend obtiene token con `user.getIdToken()`
- [ ] Frontend envía token en header `x-firebase-token`
- [ ] Backend valida token en `/api/chat`
- [ ] Tests locales pasan (con y sin token)
- [ ] Deploy a Vercel
- [ ] Test en producción:
  ```bash
  curl -X POST https://victor-ia-brain-tracker.vercel.app/api/chat \
    -H "x-firebase-token: <token-aquí>" \
    -H "Content-Type: application/json" \
    -d '{"messages": [{"role": "user", "content": "test"}]}'
  ```
- [ ] Monitorear logs en Vercel por errores 401

---

## Archivos relacionados

- **[FIREBASE-TOKEN-VALIDATION.md](./FIREBASE-TOKEN-VALIDATION.md)** — Documentación técnica completa
- **[test-firebase-validation.js](./test-firebase-validation.js)** — Test suite para validación
- **[/api/chat.js](./api/chat.js)** — Código del endpoint con validación

---

**Última actualización:** 2026-06-07  
**Estado:** ✅ Ready for production
