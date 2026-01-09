import React, { useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');
        try {
            const response = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (response.ok) {
                setStatus('Message Sent!');
                setFormData({ name: '', email: '', subject: '', message: '' });
            } else {
                setStatus('Failed to send.');
            }
        } catch (error) {
            console.error(error);
            setStatus('Error sending message.');
        }
    };

    return (
        <div className="bg-gray-50 pb-20">
    
            <div className="bg-blue-950 text-white py-20 ">
                <div className="container mx-auto px-4 md:px-8">
                    <h1 className="text-4xl font-bold">Get in Touch</h1>
                </div>
            </div>

            <div className="container mt-7 mx-auto px-4 md:px-8 -mt-32">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
                    <div className="text-white pt-8 md:pt-12">
                        <div className="mb-12 space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="bg-white/20 p-3 rounded-full">
                                    <MapPin className="w-6 h-6 text-black" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-black">Address</h3>
                                    <p className=" text-black">123 Street, City, Country</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="bg-white/20 p-3 rounded-full">
                                    <Phone className="w-6 h-6 text-black" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-black">Phone</h3>
                                    <p className=" text-black">+123 456 7890</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="bg-white/20 p-3 rounded-full">
                                    <Mail className="w-6 h-6 text-black" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-black">Email</h3>
                                    <p className=" text-black">info@example.com</p>
                                </div>
                            </div>
                        </div>

                       
                        <div className="bg-gray-300 rounded-lg overflow-hidden shadow-lg h-64 w-full relative">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.316128251874!2d75.857726!3d22.719568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcf9c8e1f1df%3A0x9b3d7b5bfa2c2e5e!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000"
                                className="w-full h-full border-0"
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />

                        </div>
                    </div>

              
                    <div className="bg-white rounded-lg shadow-xl p-8">
                        <h2 className="text-2xl font-bold text-primary mb-6">Send Us a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-primary transition"
                                    placeholder="Enter your name"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Your Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-primary transition"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-primary transition"
                                    placeholder="Subject"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Your Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-primary transition"
                                    placeholder="Type your message here..."
                                    required
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary text-white font-bold py-3 rounded hover:bg-blue-800 transition"
                            >
                                Send Message
                            </button>
                            {status && <p className="text-center text-sm mt-2 text-green-600">{status}</p>}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
