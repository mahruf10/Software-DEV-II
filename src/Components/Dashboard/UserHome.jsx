import { useContext } from 'react';
import { AuthContext } from '../Authentication/AuthProvider';

const steps = [
    { title: 'Find a property', text: 'Compare the location, price range and details.' },
    { title: 'Save your favorites', text: 'Keep the properties you like in your wishlist.' },
    { title: 'Make an offer', text: 'Offer an amount within the price range.' },
    { title: 'Complete the purchase', text: 'Pay after the agent accepts your offer.' },
];

const tips = [
    { title: 'Visit before paying', text: 'See the property in person whenever possible.' },
    { title: 'Check the documents', text: 'Verify ownership papers with a qualified professional.' },
    { title: 'Plan your budget', text: 'Include registration fees and other extra costs.' },
];

const UserHome = () => {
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
                        Welcome back, {user?.displayName || 'User'}
                    </h1>
                    <p>Here is your guide to finding and buying a property.</p>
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
                                {(user?.displayName || user?.email || 'User').charAt(0)}
                            </div>
                        )}
                        <h2 className='card-title'>{user?.displayName || 'User'}</h2>
                        <p className='grow-0 opacity-70 break-all'>{user?.email}</p>
                        <span className='badge badge-info'>User</span>
                    </div>
                </div>

                {/* How it works */}
                <div className='card bg-base-200 shadow lg:col-span-2'>
                    <div className='card-body'>
                        <h2 className='card-title mb-2'>How Buying Works</h2>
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
                <h2 className='text-xl font-bold mb-3'>Tips for Buyers</h2>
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

export default UserHome;