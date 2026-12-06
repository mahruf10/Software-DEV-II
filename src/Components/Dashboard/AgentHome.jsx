import { useContext } from 'react';
import { AuthContext } from '../Authentication/AuthProvider';

const steps = [
    { title: 'List your property', text: 'Add the title, location, price range and a photo.' },
    { title: 'Wait for verification', text: 'An admin reviews your listing.' },
    { title: 'Review offers', text: 'Accept or reject the offers from buyers.' },
    { title: 'Complete the sale', text: 'The sale is complete after the buyer pays.' },
];

const tips = [
    { title: 'Use clear photos', text: 'Choose a bright, sharp image that shows the property well.' },
    { title: 'Write a specific title', text: 'Mention the property type and its main feature.' },
    { title: 'Set a fair price range', text: 'Compare similar properties in the same area.' },
];

const AgentHome = () => {
    const { user } = useContext(AuthContext);

    const today = new Date().toLocaleDateString('en-GB', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
    });

    return (
        <div className='space-y-6 md:p-4'>
            {/* Welcome banner */}
            <div className='card bg-cyan-700 text-white'>
                <div className='card-body'>
                    <p className='text-sm opacity-80'>{today}</p>
                    <h1 className='text-2xl md:text-3xl font-bold'>
                        Welcome back, {user?.displayName || 'Agent'}
                    </h1>
                    <p>Here is your guide to listing and selling properties.</p>
                </div>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                {/* Account details */}
                <div className='card bg-base-200 shadow'>
                    <div className='card-body items-center text-center'>
                        {user?.photoURL ? (
                            <img src={user.photoURL} alt='Profile' className='w-24 h-24 rounded-full object-cover' />
                        ) : (
                            <div className='w-24 h-24 rounded-full bg-cyan-700 text-white flex items-center justify-center text-4xl font-bold uppercase'>
                                {(user?.displayName || user?.email || 'Agent').charAt(0)}
                            </div>
                        )}
                        <h2 className='card-title'>{user?.displayName || 'Agent'}</h2>
                        <p className='grow-0 opacity-70 break-all'>{user?.email}</p>
                        <span className='badge badge-info'>Agent</span>
                    </div>
                </div>

                {/* How it works */}
                <div className='card bg-base-200 shadow lg:col-span-2'>
                    <div className='card-body'>
                        <h2 className='card-title mb-2'>How Selling Works</h2>
                        <ul className='space-y-4'>
                            {steps.map((step, index) => (
                                <li key={step.title} className='flex gap-4'>
                                    <span className='w-8 h-8 shrink-0 rounded-full bg-cyan-700 text-white flex items-center justify-center font-bold'>
                                        {index + 1}
                                    </span>
                                    <div>
                                        <h3 className='font-semibold'>{step.title}</h3>
                                        <p className='text-sm opacity-70'>{step.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Tips */}
            <div>
                <h2 className='text-xl font-bold mb-3'>Tips for Better Listings</h2>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                    {tips.map((tip) => (
                        <div key={tip.title} className='card bg-base-200 border-t-4 border-cyan-700'>
                            <div className='card-body p-5'>
                                <h3 className='font-semibold'>{tip.title}</h3>
                                <p className='text-sm opacity-70'>{tip.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AgentHome;