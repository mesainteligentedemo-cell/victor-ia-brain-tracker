import Stripe from 'stripe';

const PLANS = {
  pro: {
    name: 'Brain Tracker Pro',
    amount: 69900, // $699.00 MXN in centavos
  },
  agency: {
    name: 'Brain Tracker Agency',
    amount: 199900, // $1,999.00 MXN in centavos
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { plan, uid, email } = req.body || {};

  if (!plan || !uid || !email) {
    return res.status(400).json({ error: 'Missing required fields: plan, uid, email' });
  }

  // Enterprise → redirect to WhatsApp
  if (plan === 'enterprise') {
    const text = encodeURIComponent(`Hola, quiero contratar el plan Enterprise de Victor IA Brain Tracker. Mi correo es ${email}`);
    return res.status(200).json({ redirect: `https://wa.me/521TUNUMERO?text=${text}` });
  }

  const planConfig = PLANS[plan];
  if (!planConfig) {
    return res.status(400).json({ error: `Plan inválido: ${plan}. Opciones: pro, agency, enterprise` });
  }

  // Fallback if no Stripe key
  if (!process.env.STRIPE_SECRET_KEY) {
    const text = encodeURIComponent(`Quiero+el+plan+${plan}`);
    return res.status(200).json({ url: `https://wa.me/521TUNUMERO?text=${text}` });
  }

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2023-10-16',
    });

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: 'mxn',
            product_data: {
              name: planConfig.name,
            },
            unit_amount: planConfig.amount,
            recurring: {
              interval: 'month',
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        uid,
        plan,
      },
      success_url: `https://victor-ia-brain-tracker.vercel.app/?payment=success&plan=${plan}`,
      cancel_url: 'https://victor-ia-brain-tracker.vercel.app/pricing.html',
    });

    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error('[create-checkout] Stripe error:', err.message);
    return res.status(500).json({ error: 'No se pudo crear la sesión de pago', details: err.message });
  }
}