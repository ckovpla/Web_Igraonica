import { loadStripe } from '@stripe/stripe-js';

// Test mode publishable key - bezbedno je da ovo bude u frontend kodu
// (publishable key nije tajni, za razliku od secret key-a koji ostaje samo na backendu)
export const stripePromise = loadStripe(
  'pk_test_51TlfLMRzBpH2Q2QBkljnQtsa7kynx3KcgfLgBWVwwFbrikmebGa7QLnWq5qJMVOA1Kny1F0zeX5mUt0ujbiOMQEW004a8dq9SU'
);
