import React from 'react';
import { Code, Smartphone, BarChart, ClipboardList, PenTool, Rocket, Monitor ,DotIcon} from 'lucide-react';

const Services = () => {
    return (
        <div className="bg-white pb-20">

            <div className="bg-blue-950 text-white py-5 text-center">
                <h1 className="text-4xl font-bold">Our Services</h1>
            </div>

            <div className="container mx-auto px-4 mt-16 text-center">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">

                    <div className="relative bg-white rounded-lg shadow-lg hover:shadow-2xl transition flex flex-col h-full overflow-hidden">

                        <div className="h-20 bg-blue-900"></div>

                        <div className="absolute top-2 left-1/2 -translate-x-1/2">
                            <div className="w-32 h-32 border-solid border-s-neutral-800 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-xl/30">
                                <Monitor size={50} />
                            </div>
                        </div>

                        <div className="pt-16 p-8 text-center flex flex-col flex-1">
                            <h3 className="text-3xl font-bold mb-4 text-gray-800">Web Development</h3>
                            <p className="text-gray-600 mb-6 text-base flex-1">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            </p>
                            <button className="bg-blue-500 text-white px-6 py-2 rounded text-sm font-medium hover:bg-blue-600 transition self-center">
                                Learn More
                            </button>
                        </div>
                    </div>

                    <div className="relative bg-white rounded-lg shadow-lg hover:shadow-2xl transition flex flex-col h-full overflow-hidden">

                        <div className="h-20 bg-orange-600"></div>

                        <div className="absolute top-2 left-1/2 -translate-x-1/2">
                            <div className="w-32 h-32 bg-orange-500 rounded-full flex items-center justify-center text-white shadow-xl/30">
                                <Smartphone size={50} />
                            </div>
                        </div>

                        <div className="pt-16 p-8 text-center flex flex-col flex-1">
                            <h3 className="text-3xl font-bold mb-4 text-gray-800">App Development</h3>
                            <p className="text-gray-600 mb-6 text-base flex-1">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            </p>
                            <button className="bg-orange-500 text-white px-6 py-2 rounded text-sm font-medium hover:bg-orange-600 transition self-center">
                                Learn More
                            </button>
                        </div>
                    </div>

                    <div className="relative bg-white rounded-lg shadow-lg hover:shadow-2xl transition flex flex-col h-full overflow-hidden">

                        <div className="h-20 bg-green-600"></div>

                        <div className="absolute top-2 left-1/2 -translate-x-1/2">
                            <div className="w-32 h-32 bg-green-500  rounded-full flex items-center justify-center text-white shadow-lg">
                                <BarChart size={36} />
                            </div>
                        </div>

                        <div className="pt-16 p-8 text-center flex flex-col flex-1">
                            <h3 className="text-3xl font-bold mb-4 text-gray-800">Digital Marketing</h3>
                            <p className="text-gray-600 mb-6 text-base flex-1">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            </p>
                            <button className="bg-green-500 text-white px-6 py-2 rounded text-sm font-medium hover:bg-green-600 transition self-center">
                                Learn More
                            </button>
                        </div>
                    </div>

                </div>


                {/* Our Process */}
                <div className="border-t border-gray-200 pt-16">
                    <div className="flex items-center gap-6 mb-12">
                    <div className="flex-1 h-px bg-gray-600"></div>
                    <h2 className="text-4xl font-bold whitespace-nowrap">
                        Our Process
                    </h2>
                    <div className="flex-1 h-px bg-gray-600"></div>
                </div>
                    <div className="flex flex-col md:flex-row justify-center items-center relative">
                      
                        <div className="hidden md:block absolute top-1/3 left-0 w-full h-0.5 bg-gray-300 -z-10"></div>
                        <span className="w-2 h-2 rounded-full items-center bg-slate-500 mb-4"></span>
                
                        <div className="flex flex-col items-center mx-4 md:mx-8 mb-8 md:mb-0 relative bg-white px-4">
                            <div className="p-6  rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl mb-4 shadow-lg border-4 border-white">
                                <ClipboardList size={50} />
                            </div>
                            <h4 className="font-bold text-gray-800">1. Planning</h4>
                        </div>
                        <span className="w-2 h-2 rounded-full items-center bg-slate-500 mb-4"></span>
                        <span className='w-6'></span>
                        <span className="w-2 h-2 rounded-full items-center bg-slate-500 mb-4"></span>
                       
                        <div className="flex flex-col items-center mx-4 md:mx-8 mb-8 md:mb-0 relative bg-white px-4">
                            <div className=" p-6 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-xl mb-4 shadow-lg border-4 border-white">
                                <PenTool size={50} />
                            </div>
                            <h4 className="font-bold text-gray-800">2. Design</h4>
                        </div>
                         <span className="w-2 h-2 rounded-full items-center bg-slate-500 mb-4"></span>
                         <span className='w-6'></span>
                        <span className="w-2 h-2 rounded-full items-center bg-slate-500 mb-4"></span>
                       
                        <div className="flex flex-col items-center mx-4 md:mx-8 mb-8 md:mb-0 relative bg-white px-4">
                            <div className=" p-6 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-xl mb-4 shadow-lg border-4 border-white">
                                <Code size={50} />
                            </div>
                            <h4 className="font-bold text-gray-800">3. Development</h4>
                        </div>
                        <span className="w-2 h-2 rounded-full items-center bg-slate-500 mb-4"></span>
                         <span className='w-6'></span>
                       <span className="w-2 h-2 rounded-full items-center bg-slate-500 mb-4"></span>
                        
                        <div className="flex flex-col items-center mx-4 md:mx-8 relative bg-white px-4">
                            <div className="p-6 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-xl mb-4 shadow-lg border-4 border-white">
                                <Rocket size={50} />
                            </div>
                            <h4 className="font-bold text-gray-800">4. Launch</h4>
                        </div>
                         <span className="w-2 h-2 rounded-full items-center bg-slate-500 mb-4"></span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Services;
