import React from 'react';
import { Shield } from 'lucide-react';

const About = () => {
    return (
        <div className="bg-white pb-20">
    
            <div className="bg-blue-950 text-white py-5 text-center">
                <h1 className="text-4xl font-bold">About Us</h1>
            </div>

            <div className="container mx-auto px-4 mt-12 max-w-4xl">
          
                <div className="mb-12">
                    <h2 className="text-3xl font-bold mb-4 text-black">Who We Are</h2>
                    <p className="text-gray-900 leading-relaxed mb-4">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                    <p className="text-gray-900 leading-relaxed">
                        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                        Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                </div>
                <hr className='h-[2px] m-3 bg-slate-600'/>
               
                <h2 className="text-2xl font-bold mb-4 text-black">Our Mission</h2>
                <div className="flex flex-col md:flex-row items-start mt-3 gap-12 mb-16">
                    <div className="bg-blue-100 p-4 rounded-full mt-2 shrink-0 text-primary">
                        <Shield size={32} />
                    </div>
                    <div>
                        <p className="text-gray-900 leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                             ex ea commodo consequat.
                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
                        </p>
                    </div>
                </div>
                <hr className='h-[2px] m-3 bg-slate-600'/>
            </div>

  
            <div className="bg-gray-50 py-5">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl ml-32 font-bold mb-8 text-gray-800">Our Team</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                 
                        <div className='text-center'>
                        <div className="bg-whiterounded-lg shadow text-center hover:shadow-xl transition">
                                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="John Doe" className="w-full h-full object-cover" />
                        </div>
                            <h3 className="text-xl mt-4 font-bold text-gray-800">John Doe</h3>
                            <p className="text-gray-500 mb-2">CEO</p>
                            <div className="w-20 h-1 bg-primary mx-auto"></div>
                        </div>
                  
                        <div className='text-center'>
                        <div className="bg-whiterounded-lg shadow text-center hover:shadow-xl transition">
                                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Jane Smith" className="w-full h-full object-cover" />
                        </div>
                            <h3 className="text-xl mt-4 font-bold text-gray-800">Jane Smith</h3>
                            <p className="text-gray-500 mb-2">Lead Developer</p>
                            <div className="w-20 h-1 bg-primary mx-auto"></div>
                        </div>
  
                        <div className='text-center'>
                        <div className="bg-whiterounded-lg shadow text-center hover:shadow-xl transition">
                                 <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Mark Wilson" className="w-full h-full object-cover" />
                        </div>
                            <h3 className="text-xl mt-4 font-bold text-gray-800">Mark Wilson</h3>
                            <p className="text-gray-500 mb-2">Marketing Head</p>
                            <div className="w-20 h-1 bg-primary mx-auto"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
