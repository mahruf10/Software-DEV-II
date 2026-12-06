
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Authentication/AuthProvider';
import useAxiosSecure from '../Hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const CheckOut = ({ data = [] }) => {
    const stripe = useStripe();
    const elements = useElements();
    const axiosSecure = useAxiosSecure();
    const { user, loading } = useContext(AuthContext);

    const [clientSecret, setClientSecret] = useState('');
    const [error, setError] = useState('');
    const [transactionId, setTransactionId] = useState('');
    const [cardComplete, setCardComplete] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [intentLoading, setIntentLoading] = useState(true);

    const totalPrice = data.reduce(
        (total, item) => total + Number(item.offerAmount),
        0
    );

    // Create Payment Intent
    useEffect(() => {
        if (totalPrice <= 0) {
            setIntentLoading(false);
            return;
        }

        let active = true;

        const createIntent = async () => {
            try {
                setIntentLoading(true);
                setError('');

                const res = await axiosSecure.post(
                    '/create-checkout-intent',
                    { price: totalPrice }
                );

                console.log('Payment Intent Response:', res.data);

                if (!res.data.clientSecret) {
                    throw new Error('Client Secret not found in backend response');
                }

                if (active) {
                    setClientSecret(res.data.clientSecret);
                }

            } catch (err) {
                console.error('Intent Error:', err.response?.data || err);

                if (active) {
                    setError('Payment initialization failed. Please try again.');
                }
            } finally {
                if (active) {
                    setIntentLoading(false);
                }
            }
        };

        createIntent();

        return () => {
            active = false;
        };

    }, [axiosSecure, totalPrice]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!stripe || !elements || !clientSecret || !cardComplete) {
            return;
        }

        const card = elements.getElement(CardElement);

        if (!card) return;

        setProcessing(true);
        setError('');

        try {
            // Create Payment Method
            const { error: methodError } =
                await stripe.createPaymentMethod({
                    type: 'card',
                    card,
                    billing_details: {
                        name: user?.displayName,
                        email: user?.email
                    }
                });

            if (methodError) {
                setError(methodError.message);
                return;
            }

            // Confirm Payment
            const { paymentIntent, error: confirmError } =
                await stripe.confirmCardPayment(clientSecret, {
                    payment_method: {
                        card,
                        billing_details: {
                            name: user?.displayName,
                            email: user?.email
                        }
                    }
                });

            if (confirmError) {
                setError(confirmError.message);
                return;
            }

            if (paymentIntent?.status === 'succeeded') {
                setTransactionId(paymentIntent.id);

                const byAgent = data.reduce((acc, item) => {
                    (acc[item.agentName] =
                        acc[item.agentName] || []).push(item);
                    return acc;
                }, {});

                const date = new Date();

                await Promise.all(
                    Object.entries(byAgent).map(([agentName, items]) =>
                        axiosSecure.post('/payment', {
                            userEmail: user.email,
                            agentName,
                            price: items.reduce(
                                (total, item) =>
                                    total + Number(item.offerAmount), 0
                            ),
                            cartIds: items.map(item => item._id),
                            transactionId: paymentIntent.id,
                            date
                        })
                    )
                );

                Swal.fire({
                    title: `Thank You ${user?.displayName} for Payment!`,
                    icon: 'success'
                });
            }

        } catch (err) {
            console.error('Payment Error:', err);
            setError(err.response?.data?.message || err.message || 'Payment failed');
        } finally {
            setProcessing(false);
        }
    };

    if (loading) {
        return <p>Please wait...</p>;
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <CardElement
                    onChange={(event) => {
                        setCardComplete(event.complete);
                        if (event.error) {
                            setError(event.error.message);
                        } else {
                            setError('');
                        }
                    }}
                    options={{
                        style: {
                            base: {
                                fontSize: '16px',
                                color: '#424770',
                                '::placeholder': {
                                    color: '#aab7c4'
                                }
                            },
                            invalid: {
                                color: '#9e2146'
                            }
                        }
                    }}
                />

                <button
                    className="btn btn-sm btn-primary my-3"
                    type="submit"
                    disabled={
                        !stripe ||
                        !clientSecret ||
                        !cardComplete ||
                        processing ||
                        intentLoading
                    }
                >
                    {processing
                        ? 'Processing...'
                        : intentLoading
                        ? 'Loading...'
                        : 'Pay'}
                </button>

                <p className="text-red-600">{error}</p>

                {transactionId && (
                    <div className="badge badge-dash">
                        Your transaction Id:
                        <span className="text-green-600">
                            {transactionId}
                        </span>
                    </div>
                )}
            </form>
        </div>
    );
};

export default CheckOut;
