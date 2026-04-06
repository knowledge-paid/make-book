import type { APIRoute } from 'astro';
import Stripe from 'stripe';
import { BOOK_PRICE_CENTS } from '../../lib/constants';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');

export const POST: APIRoute = async ({ request }) => {
  // Basic CSRF check - verify origin
  const origin = request.headers.get('origin');
  const allowedOrigins = [process.env.SITE_URL, 'http://localhost:4321'];
  if (origin && !allowedOrigins.includes(origin)) {
    return new Response(JSON.stringify({ error: 'Invalid origin' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { priceId } = await request.json();

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Make: Indie Maker Blueprint',
              description: 'Lifetime access + All future updates',
            },
            unit_amount: BOOK_PRICE_CENTS,
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.SITE_URL || 'http://localhost:4321'}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.SITE_URL || 'http://localhost:4321'}/checkout`,
      metadata: {
        priceId: priceId || 'price_make_book_lifetime',
      },
    });

    return new Response(JSON.stringify({ url: session.url }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return new Response(JSON.stringify({ error: 'Failed to create checkout session' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
