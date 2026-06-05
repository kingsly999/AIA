import React from 'react';
import { Wrench, Code, Rocket } from 'lucide-react';

export default function UnderDevelopment() {
  return (
    <div className="min-h-80 bg-white flex items-center justify-center p-2">
      <div className="max-w-2xl w-full text-center">
        {/* Icon Section */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
            <div className="relative bg-blue-50 p-6 rounded-full">
              <Wrench className="w-8 h-8 text-blue-600" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-md font-bold text-gray-900 mb-4">
          Under Development
        </h1>

        {/* Subheading */}
        <p className="text-sm text-gray-600 mb-8">
          We're working hard to bring you something amazing
        </p>

        {/* Description */}
        <div className="bg-blue-50 border-l-4 text-xs border-blue-600 p-6 mb-8 text-left">
          <p className="text-gray-700 leading-relaxed">
            This feature is currently being built by our development team. 
            We're crafting a seamless experience with attention to every detail. 
            Check back soon to see what we've been working on!
          </p>
        </div>

        {/* Features in Progress */}
        {/* <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 border-2 border-blue-100 rounded-lg hover:border-blue-300 transition-colors">
            <Code className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Coding</h3>
            <p className="text-sm text-gray-600">Building robust functionality</p>
          </div>
          
          <div className="p-6 border-2 border-blue-100 rounded-lg hover:border-blue-300 transition-colors">
            <Wrench className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Testing</h3>
            <p className="text-sm text-gray-600">Ensuring quality & performance</p>
          </div>
          
          <div className="p-6 border-2 border-blue-100 rounded-lg hover:border-blue-300 transition-colors">
            <Rocket className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Launching</h3>
            <p className="text-sm text-gray-600">Preparing for deployment</p>
          </div>
        </div> */}

        {/* Progress Bar */}
        {/* <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span className="text-blue-600 font-semibold">In Progress...</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full animate-pulse" style={{ width: '65%' }}></div>
          </div>
        </div> */}

        {/* CTA Button */}
        {/* <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg shadow-blue-200">
          Notify Me When Ready
        </button> */}

        {/* Footer Note */}
        {/* <p className="text-sm text-gray-500 mt-8">
          Have questions? <a href="mailto:support@example.com" className="text-blue-600 hover:text-blue-700 underline">Contact our team</a>
        </p> */}
      </div>
    </div>
  );
}