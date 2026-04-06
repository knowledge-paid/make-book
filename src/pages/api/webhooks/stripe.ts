import type { APIRoute } from 'astro';
import Stripe from 'stripe';
import { db } from '../../../lib/db';
import { users } from '../../../lib/db/schema';
import { eq } from 'drizzle-orm';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');

export const POST: APIRoute = async ({ request }) => {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return new Response('No signature', { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET || ''
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return new Response('Invalid signature', { status: 400 });
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const customerId = session.customer as string;

        if (!customerId) {
          console.error('No customer ID in session');
          break;
        }

        const customer = await stripe.customers.retrieve(customerId);

        if (customer.deleted) {
          console.error('Customer was deleted');
          break;
        }

        const email = customer.email;

        if (email) {
          await db
            .update(users)
            .set({
              role: 'paid',
              stripeCustomerId: customerId,
              paidAt: new Date(),
              updatedAt: new Date(),
            })
            .where(eq(users.email, email));
          console.log(`Updated user ${email} to paid`);
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;

        if (!customerId) {
          console.error('No customer ID in subscription');
          break;
        }

        await db
          .update(users)
          .set({
            role: 'logged_in',
            updatedAt: new Date(),
          })
          .where(eq(users.stripeCustomerId, customerId));
        console.log(`Downgraded user ${customerId} to logged_in`);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }
  } catch (err) {
    console.error('Webhook processing error:', err);
    return new Response('Processing error', { status: 500 });
  }

  return new Response('OK', { status: 200 });
};
