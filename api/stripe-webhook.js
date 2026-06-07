import Stripe from 'stripe';

// Vercel: disable body parser to read raw body for Stripe signature verification
export const config = {
  api: {
    bodyParser: false,
  },
};

const FIRESTORE_BASE = 'https://firestore.googleapis.com/v1/projects/victor-ia-tracker/databases/(default)/documents/users';

async function updateFirestoreUser(uid, fields) {
  const apiKey = process.env.FIREBASE_API_KEY;
  const url = `${FIRESTORE_BASE}/${uid}${apiKey ? `?key=${apiKey}` : ''}`;

  // Build Firestore PATCH body (field mask + values)
  const fieldPaths = Object.keys(fields);
  const updateMask = fieldPaths.map((f) => `updateMask.fieldPaths=${encodeURIComponent(f)}`).join('&');

  const firestoreFields = {};
  for (const [key, value] of Object.entries(fields)) {
    if (typeof value === 'string') {
      firestoreFields[key] = { stringValue: value };
    } else if (typeof value === 'number') {
      firestoreFields[key] = { integerValue: String(value) };
    } else if (value && typeof value === 'object' && value._type === 'timestamp') {
      firestoreFields[key] = { timestampValue: value.value };
    } else {
      firestoreFields[key] = { stringValue: String(value) };
    }
  }

  const separator = apiKey ? '&' : '?';
  const patchUrl = `${url}${apiKey ? '&' : '?'}${updateMask}`.replace(
    apiKey ? `?key=${apiKey}&` : '?',
    apiKey ? `?key=${apiKey}&` : '?'
  );

  // Simpler URL construction
  const baseUrl = apiKey
    ? `${FIRESTORE_BASE}/${uid}?key=${apiKey}&${updateMask}`
    : `${FIRESTORE_BASE}/${uid}?${updateMask}`;

  const response = await fetch(baseUrl, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: firestoreFields }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Firestore PATCH failed (${response.status}): ${text}`);
  }

  return response.json();
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Read raw body for Stripe signature verification
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const rawBody = Buffer.concat(chunks).toString();

  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const stripeKey = process.env.STRIPE_SECRET_KEY;

  // Graceful fallback if env vars missing
  if (!stripeKey) {
    console.warn('[stripe-webhook] STRIPE_SECRET_KEY not set — ignoring event');
    return res.status(200).json({ received: true, warning: 'No Stripe key configured' });
  }

  // REQUIRED: Webhook secret must be configured for signature validation
  if (!webhookSecret) {
    console.error('[stripe-webhook] STRIPE_WEBHOOK_SECRET is required but not set');
    return res.status(403).json({ error: 'Webhook signature secret not configured' });
  }

  // REQUIRED: Stripe signature header must be present
  if (!sig) {
    console.error('[stripe-webhook] stripe-signature header missing');
    return res.status(400).json({ error: 'Missing stripe-signature header' });
  }

  const stripe = new Stripe(stripeKey, { apiVersion: '2023-10-16' });

  let event;

  // Validate webhook signature using Stripe's constructEvent
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
    console.log(`[stripe-webhook] Signature verified for event: ${event.type}`);
  } catch (err) {
    console.error('[stripe-webhook] Signature verification failed:', err.message);
    return res.status(400).json({ error: `Webhook signature invalid: ${err.message}` });
  }

  console.log(`[stripe-webhook] Event received: ${event.type}`);

  try {
    if (event.type === 'checkout.session.completed' || event.type === 'invoice.paid') {
      const session = event.data.object;

      // Extract uid and plan from metadata
      const uid = session.metadata?.uid || session.subscription_details?.metadata?.uid;
      const plan = session.metadata?.plan || session.subscription_details?.metadata?.plan;
      const customerId = session.customer;

      if (!uid) {
        console.warn('[stripe-webhook] No uid in metadata — cannot update Firestore');
        return res.status(200).json({ received: true, warning: 'No uid in metadata' });
      }

      const fields = {
        planActivatedAt: new Date().toISOString(),
      };

      if (plan) fields.plan = plan;
      if (customerId) fields.stripeCustomerId = customerId;

      try {
        await updateFirestoreUser(uid, fields);
        console.log(`[stripe-webhook] Updated Firestore for uid=${uid} plan=${plan}`);
      } catch (firestoreErr) {
        // Log but don't fail the webhook — Stripe will retry on 5xx
        console.error('[stripe-webhook] Firestore update failed:', firestoreErr.message);
      }
    } else if (event.type === 'customer.subscription.deleted') {
      const subscription = event.data.object;
      const uid = subscription.metadata?.uid;

      if (!uid) {
        console.warn('[stripe-webhook] No uid in subscription metadata — cannot downgrade');
        return res.status(200).json({ received: true, warning: 'No uid in subscription metadata' });
      }

      try {
        await updateFirestoreUser(uid, {
          plan: 'starter',
          planActivatedAt: new Date().toISOString(),
        });
        console.log(`[stripe-webhook] Downgraded uid=${uid} to starter`);
      } catch (firestoreErr) {
        console.error('[stripe-webhook] Firestore downgrade failed:', firestoreErr.message);
      }
    } else {
      console.log(`[stripe-webhook] Unhandled event type: ${event.type}`);
    }
  } catch (err) {
    console.error('[stripe-webhook] Unexpected error:', err.message);
    return res.status(500).json({ error: 'Internal server error', details: err.message });
  }

  return res.status(200).json({ received: true });
}
