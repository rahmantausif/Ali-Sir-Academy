import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Truck, CheckCircle, Send, ArrowRight } from 'lucide-react';

const Checkout = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        state: '',
        pincode: '',
        country: 'India'
    });
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await response.json();
            if (data.success) {
                setStatus('success');
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Submit error:', error);
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <div className="checkout-page section bg-primary min-h-screen flex items-center justify-center">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="container text-center bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto"
                >
                    <div className="flex justify-center mb-6">
                        <CheckCircle size={80} className="text-sage" />
                    </div>
                    <h2 className="serif mb-4">Order Received!</h2>
                    <p className="text-secondary mb-8">
                        Thank you for your order, {formData.name}. We have received your details. Please ensure you have completed the payment via the QR code. We will contact you soon.
                    </p>
                    <button 
                        onClick={() => window.location.href = '/'}
                        className="btn btn-primary w-full"
                    >
                        Back to Home
                    </button>
                </motion.div>
                <style jsx>{`
                    .min-h-screen { min-height: 100vh; }
                    .flex { display: flex; }
                    .items-center { align-items: center; }
                    .justify-center { justify-content: center; }
                `}</style>
            </div>
        );
    }

    return (
        <div className="checkout-page">
            <section className="section bg-primary header-simple">
                <div className="container text-center">
                    <h1 className="serif italic mb-2">Checkout</h1>
                    <p className="subtitle uppercase text-gold">Complete your purchase</p>
                </div>
            </section>

            <section className="section bg-white">
                <div className="container grid-checkout">
                    {/* Form Section */}
                    <div className="checkout-form-container">
                        <h3 className="serif mb-5 flex items-center gap-3">
                            <Truck size={24} className="text-gold" /> Shipping Details
                        </h3>
                        <form onSubmit={handleSubmit} className="checkout-form">
                            <div className="form-group mb-4">
                                <label>Full Name</label>
                                <input 
                                    type="text" name="name" required 
                                    value={formData.name} onChange={handleChange}
                                    placeholder="Enter your full name"
                                />
                            </div>
                            <div className="form-row mb-4">
                                <div className="form-group flex-1">
                                    <label>Email Address</label>
                                    <input 
                                        type="email" name="email" required 
                                        value={formData.email} onChange={handleChange}
                                        placeholder="email@example.com"
                                    />
                                </div>
                                <div className="form-group flex-1">
                                    <label>Phone Number</label>
                                    <input 
                                        type="tel" name="phone" required 
                                        value={formData.phone} onChange={handleChange}
                                        placeholder="Your 10-digit number"
                                    />
                                </div>
                            </div>
                            <div className="form-group mb-4">
                                <label>Full Address</label>
                                <textarea 
                                    name="address" required rows="3"
                                    value={formData.address} onChange={handleChange}
                                    placeholder="House No, Street, Area"
                                ></textarea>
                            </div>
                            <div className="form-row mb-6">
                                <div className="form-group flex-1">
                                    <label>State</label>
                                    <input 
                                        type="text" name="state" required 
                                        value={formData.state} onChange={handleChange}
                                        placeholder="e.g. Maharashtra"
                                    />
                                </div>
                                <div className="form-group flex-1">
                                    <label>Pincode</label>
                                    <input 
                                        type="text" name="pincode" required 
                                        value={formData.pincode} onChange={handleChange}
                                        placeholder="6 digits"
                                    />
                                </div>
                            </div>
                            
                            <button 
                                type="submit" 
                                disabled={status === 'submitting'}
                                className="btn btn-primary w-full flex items-center justify-center gap-2"
                            >
                                {status === 'submitting' ? 'Processing...' : 'Confirm Order Details'}
                                <ArrowRight size={18} />
                            </button>
                            {status === 'error' && (
                                <p className="text-red-500 mt-3 text-sm text-center">Something went wrong. Please try again.</p>
                            )}
                        </form>
                    </div>

                    {/* Payment Section */}
                    <div className="payment-container">
                        <div className="payment-card shadow-lg p-8 rounded-2xl bg-primary">
                            <h3 className="serif mb-4 flex items-center gap-3">
                                <CreditCard size={24} className="text-gold" /> Payment (UPI)
                            </h3>
                            <p className="description-text mb-6 text-sm">
                                Please scan the QR code below using any UPI app (GPay, PhonePe, Paytm, etc.) to complete your payment.
                            </p>
                            
                            <div className="qr-box flex justify-center mb-6 bg-white p-4 rounded-xl shadow-inner">
                                <img 
                                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=sabiralijlp5@oksbi%26pn=AliSirAcademy%26cu=INR`} 
                                    alt="UPI QR Code" 
                                    className="qr-img"
                                />
                            </div>
                            
                            <div className="payment-info text-center">
                                <p className="font-bold text-lg mb-1">UPI ID: <span className="text-gold">sabiralijlp5@oksbi</span></p>
                                <p className="text-xs text-secondary italic">Scan and pay the book amount, then submit the form.</p>
                            </div>

                            <div className="mt-8 border-t border-dashed border-gray-300 pt-6">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="font-medium">Book Price</span>
                                    <span className="font-bold">₹299</span>
                                </div>
                                <div className="flex justify-between items-center text-sage">
                                    <span className="font-medium">Delivery</span>
                                    <span className="font-bold">FREE</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx>{`
                .header-simple { padding-top: 150px; padding-bottom: 50px; }
                .grid-checkout { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 60px; align-items: flex-start; }
                
                .checkout-form { display: flex; flex-direction: column; }
                .form-group { display: flex; flex-direction: column; gap: 8px; }
                .form-group label { font-weight: 600; font-size: 14px; color: var(--text-primary); }
                .form-group input, .form-group textarea {
                    padding: 12px 16px;
                    border: 1.5px solid #e2e8f0;
                    border-radius: 8px;
                    font-size: 16px;
                    transition: all 0.3s;
                }
                .form-group input:focus, .form-group textarea:focus {
                    border-color: var(--accent-gold);
                    outline: none;
                    box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1);
                }
                .form-row { display: flex; gap: 20px; }
                .flex-1 { flex: 1; }
                .w-full { width: 100%; }
                
                .payment-card { border: 1px solid rgba(0,0,0,0.05); position: sticky; top: 100px; }
                .qr-img { width: 200px; height: 200px; }
                
                .text-red-500 { color: #ef4444; }
                .gap-3 { gap: 12px; }
                .gap-2 { gap: 8px; }

                @media (max-width: 992px) {
                    .grid-checkout { grid-template-columns: 1fr; gap: 40px; }
                    .payment-container { order: -1; }
                }
            `}</style>
        </div>
    );
};

export default Checkout;
