import { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { toast } from 'react-toastify';

const cardElementOptions = {
  style: {
    base: {
      fontSize: '16px',
      color: '#ffffff',
      fontFamily: 'inherit',
      '::placeholder': { color: '#8899cc' },
    },
    invalid: { color: '#ff6b6b' },
  },
  hidePostalCode: true,
};

// total - cena u RSD (prikaz), clientSecret - dobijen sa backenda za ovaj iznos
// onSuccess(paymentIntentId) - poziva se kad Stripe potvrdi uspešnu uplatu
const StripeOrderCheckoutForm = ({ total, clientSecret, onSuccess, paying, setPaying }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [cardError, setCardError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements || !clientSecret) return;

    setPaying(true);
    setCardError('');

    const cardElement = elements.getElement(CardElement);

    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: { card: cardElement },
    });

    if (error) {
      setCardError(error.message);
      toast.error(error.message);
      setPaying(false);
      return;
    }

    if (paymentIntent && paymentIntent.status === 'succeeded') {
      toast.success('Uplata uspešna!');
      onSuccess(paymentIntent.id);
    } else {
      toast.error('Plaćanje nije završeno.');
      setPaying(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className='card-dark p-4'>
        <h6 className='fw-bold mb-4'>💳 Podaci kartice (Stripe test mod)</h6>

        <div className='mb-2 p-2' style={{ background: 'rgba(0,255,136,0.06)', borderRadius: 8, fontSize: '0.75rem', color: 'var(--text-sub)' }}>
          Test kartica: <strong>4242 4242 4242 4242</strong> · bilo koji budući datum · bilo koji CVC
        </div>

        <div className='mb-4 mt-3' style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.03)' }}>
          <CardElement options={cardElementOptions} />
        </div>

        {cardError && <div className='text-danger small mb-3'>{cardError}</div>}

        <button type='submit' className='btn btn-neon border-0 w-100 py-2' disabled={!stripe || paying}>
          {paying ? '⏳ Obrada plaćanja...' : `Plati ${total.toLocaleString()} RSD`}
        </button>
      </div>
    </form>
  );
};

export default StripeOrderCheckoutForm;
