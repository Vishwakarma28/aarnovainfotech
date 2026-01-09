import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, Phone } from 'lucide-react';

const Home = () => {
    return (
        <div className="bg-gray-50 pb-20">
       
            <div className="bg-primary text-white py-32 pb-48 relative overflow-hidden">
        
                <div className="absolute inset-0 bg-blue-900/50"></div>
                <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center"></div>

                <div className="container mx-auto px-4 text-center relative z-10">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Welcome to Our Website</h1>
                    <p className="text-xl md:text-2xl mb-10 text-blue-100 font-light">Build Your Future With Us</p>
                    <Link to="/login" className="bg-secondary hover:bg-blue-500 text-white px-8 py-3 rounded text-lg font-semibold transition shadow-lg inline-block">
                        Get Started
                    </Link>
                </div>
            </div>
            {/*Cards*/}
            <div className="flex mx-auto px-4 -mt-24">
                <div className="grid grid-cols-1 md:grid-cols-3 items-stretch w-full">

                    {/* Card 1 */}
                    <div className="h-full flex flex-col justify-start border-2 border-y-0 md:border-y md:border-slate-600 p-8 text-center">
                        <div className="flex justify-center mt-7 z-40">
                            <div className="relative p-6 bg-gray-100 rounded-full text-gray-700 shadow-lg">
                                <Briefcase size={55} />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold mb-2">Our Services</h3>
                    </div>

                    {/* Card 2 */}
                    <div className="h-full flex flex-col justify-start border-2 border-y-0 md:border-y md:border-slate-600 p-8 text-center">
                        <div className="flex justify-center mt-7">
                            <div className="relative p-6 bg-gray-100 rounded-full text-gray-700 shadow-lg">
                                <Users size={55} />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold mb-2">About Us</h3>
                    </div>

                    {/* Card 3 */}
                    <div className="h-full flex flex-col justify-start border-2 border-y-0 md:border-y md:border-slate-600 p-8 text-center">
                        <div className="flex justify-center mt-7">
                            <div className="relative p-6 bg-gray-100 rounded-full text-gray-700 shadow-lg">
                                <Phone size={55} />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold mb-2">Contact Us</h3>
                    </div>

                </div>
            </div>
          
            <div className="container mx-auto px-4 py-20">
                <div className="flex items-center gap-6 mb-12">
                    <div className="flex-1 h-px bg-gray-600"></div>
                    <h2 className="text-5xl font-bold whitespace-nowrap">
                        Featured Section
                    </h2>
                    <div className="flex-1 h-px bg-gray-600"></div>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-12">
                   
                    <div className="w-full md:w-1/2">
                        <div className="bg-gray-200 rounded-lg overflow-hidden shadow-lg h-64 md:h-80 relative">
                           
                            <img
                                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                                alt="Featured Landscape"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    <div className="w-full md:w-1/2">
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
                        </p>
                        <button className="bg-accent text-white px-6 py-2 rounded hover:bg-yellow-500 transition font-medium">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
