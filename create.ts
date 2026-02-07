import type { NextApiRequest, NextApiResponse } from 'next';
import Stripe from 'stripe';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { getUserFromRequest } from '@/utils/auth';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16',
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    await dbConnect();
    
    const user = getUserFromRequest(req);
    
    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const { plan } = req.body; // 'monthly' or 'yearly'

    if (!['monthly', 'yearly'].includes(plan)) {
      return res.status(400).json({ message: 'Invalid plan' });
    }

    const userData = await User.findById(user.userId);
    if (!userData) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Create or get Stripe customer
    let customerId = userData.subscription?.stripeCustomerId;
    
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: userData.email,
        name: userData.name,
        metadata: {
          userId: user.userId,
        },
      });
      customerId = customer.id;
    }

    // Create subscription
    const priceId = plan === 'monthly' 
      ? 'price_monthly_premium' // Replace with your actual Stripe price ID
      : 'price_yearly_premium'; // Replace with your actual Stripe price ID

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/subscribe`,
      metadata: {
        userId: user.userId,
        plan,
      },
    });

    // Update user with customer ID
    userData.subscription.stripeCustomerId = customerId;
    await userData.save();

    res.status(200).json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error('Subscription error:', error);
    res.status(500).json({ message: 'Subscription creation failed' });
  }
}
