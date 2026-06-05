// 'use client';
// import React, { useState } from 'react';
// import { Check, X } from 'lucide-react';
// import Header from '../../components/Landing/Navbar'
// import Footer from "../../components/Landing/Footer";
// import { useRouter } from 'next/navigation';

// export default function AIAPricingPage() {
//   const [hoveredPlan, setHoveredPlan] = useState(null);
//   const [isYearly, setIsYearly] = useState(false);
//   const router = useRouter();

//   const plans = [
//     {
//       name: 'Custom Plan',
//       monthlyPrice: '₹18673.61',
//       yearlyPrice: '₹186736.1',
//       description: 'Tailored for your specific needs',
//       maxOrgs: '1',
//       maxUsers: '3',
//       maxCampaigns: '3 × 3',
//       emailCampaigns: true,
//       callCampaigns: false,
//       color: 'from-blue-500 to-blue-600',
//       popular: false
//     },
//     {
//       name: 'Starter',
//       monthlyPrice: '₹29457.35',
//       yearlyPrice: '₹294573.5',
//       description: 'Perfect for small teams',
//       maxOrgs: '1',
//       maxUsers: '3',
//       maxCampaigns: '3',
//       emailCampaigns: true,
//       callCampaigns: false,
//       color: 'from-purple-500 to-purple-600',
//       popular: false
//     },
//     {
//       name: 'Pro',
//       monthlyPrice: '₹38488.03',
//       yearlyPrice: '₹384880.3',
//       description: 'For growing businesses',
//       maxOrgs: '3',
//       maxUsers: '5',
//       maxCampaigns: '10',
//       emailCampaigns: true,
//       callCampaigns: false,
//       color: 'from-indigo-500 to-indigo-600',
//       popular: true
//     },
//     {
//       name: 'Enterprise',
//       monthlyPrice: '₹82868.83',
//       yearlyPrice: '₹828688.3',
//       description: 'Advanced features for large teams',
//       maxOrgs: '5',
//       maxUsers: '10+',
//       maxCampaigns: '50',
//       emailCampaigns: true,
//       callCampaigns: false,
//       color: 'from-violet-500 to-violet-600',
//       popular: false
//     }
//   ];

//   const features = [
//     { name: 'Max Organizations', key: 'maxOrgs' },
//     { name: 'Max Users', key: 'maxUsers' },
//     { name: 'Max Campaigns', key: 'maxCampaigns' },
//     { name: 'Emails (Up to 100)', key: 'emailCampaigns' },
//     { name: 'Mobile# (Up to 100)', key: 'callCampaigns' }
//   ];


//   function handleClick(plan){
//       router.push('/Login');
//   }

//   return (
//     <>
//     <Header />
//     <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-8 animate-fade-in mt-4">
//           <h1 className="text-xl font-bold text-gray-900 mb-2">
//             Choose Your Perfect Plan
//           </h1>
//           <p className="text-sm text-gray-600 max-w-2xl mx-auto">
//             Powerful pricing plans for businesses of all sizes. Scale as you grow.
//           </p>
          
//           {/* Billing Toggle */}
//           <div className="flex items-center justify-center mt-8 space-x-4">
//             <span className={`text-sm font-medium ${!isYearly ? 'text-blue-600' : 'text-gray-600'}`}>
//               Monthly
//             </span>
//             <button
//               onClick={() => setIsYearly(!isYearly)}
//               className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
//                 isYearly ? 'bg-blue-600' : 'bg-gray-300'
//               }`}
//             >
//               <span
//                 className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
//                   isYearly ? 'translate-x-7' : 'translate-x-1'
//                 }`}
//               />
//             </button>
//             <span className={`text-sm font-medium ${isYearly ? 'text-blue-600' : 'text-gray-600'}`}>
//               Yearly
//               <span className="ml-1 text-xs text-green-600 font-semibold">(Save 10%)</span>
//             </span>
//           </div>
//         </div>

//         {/* Pricing Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
//           {plans.map((plan, index) => (
//             <div
//               key={plan.name}
//               className={`relative transform transition-all duration-300 ${
//                 hoveredPlan === index ? 'scale-105 z-10' : 'scale-100'
//               }`}
//               onMouseEnter={() => setHoveredPlan(index)}
//               onMouseLeave={() => setHoveredPlan(null)}
//               style={{
//                 animation: `slideUp 0.6s ease-out ${index * 0.1}s both`
//               }}
//             >
//               {plan.popular && (
//                 <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
//                   <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
//                     Most Popular
//                   </span>
//                 </div>
//               )}
              
//               <div className={`h-full bg-white rounded-2xl shadow-lg overflow-hidden border-2 transition-all duration-300 ${
//                 hoveredPlan === index
//                   ? 'border-blue-600 shadow-blue-200'
//                   : 'border-gray-200'
//               }`}>
//                 {/* Card Header with Gradient */}
//                 <div className={`bg-gradient-to-r ${plan.color} p-3 text-white`}>
//                   <h3 className="text-md font-bold mb-2">{plan.name}</h3>
//                   <p className="text-xs opacity-90">{plan.description}</p>
//                 </div>

//                 {/* Price Section */}
//                 <div className="p-6 bg-gray-50">
//                   <div className="flex items-baseline justify-center mb-6">
//                     <span className="text-md font-bold text-gray-900">
//                       {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
//                     </span>
//                     <span className="text-gray-600 ml-2 text-sm">
//                       /{isYearly ? 'year' : 'month'}
//                     </span>
//                   </div>

//                   {/* Features List */}
//                   <div className="space-y-4">
//                     {features.map((feature) => (
//                       <div key={feature.name} className="flex items-start">
//                         <div className="flex-shrink-0 mt-1">
//                           {typeof plan[feature.key] === 'boolean' ? (
//                             plan[feature.key] ? (
//                               <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
//                                 <Check className="w-3 h-3 text-white" />
//                               </div>
//                             ) : (
//                               <div className="w-5 h-5 rounded-full bg-gray-300 flex items-center justify-center">
//                                 <X className="w-3 h-3 text-gray-500" />
//                               </div>
//                             )
//                           ) : (
//                             <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
//                               <Check className="w-3 h-3 text-white" />
//                             </div>
//                           )}
//                         </div>
//                         <div className="ml-3">
//                           <p className="text-sm text-gray-600">{feature.name}</p>
//                           {typeof plan[feature.key] !== 'boolean' && (
//                             <p className="text-xs font-semibold text-gray-900">
//                               {plan[feature.key]}
//                             </p>
//                           )}
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   {/* CTA Button */}
//                   <button
//                     className={`w-full mt-8 py-3 px-6 text-xs rounded-lg font-semibold transition-all duration-300 transform ${
//                       plan.popular
//                         ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-xl hover:scale-105'
//                         : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
//                     }`}
//                     onClick={()=> handleClick(plan)}
//                   >
//                     Get Started
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Feature Comparison Table */}
//         <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
//           <div className="px-6 py-8">
//             <h2 className="text-xl font-bold text-gray-900 text-center mb-8">
//               Detailed Feature Comparison
//             </h2>
            
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead>
//                   <tr className="border-b text-sm border-gray-200">
//                     <th className="text-left py-4 px-4 text-gray-700 font-semibold">
//                       Features
//                     </th>
//                     {plans.map((plan) => (
//                       <th key={plan.name} className="text-center py-4 px-4">
//                         <div className="text-gray-900 font-bold">{plan.name}</div>
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {features.map((feature, idx) => (
//                     <tr
//                       key={feature.name}
//                       className={`border-b border-gray-100 text-sm transition-colors hover:bg-blue-50`}
//                     >
//                       <td className="py-4 px-4 text-gray-700 font-medium">
//                         {feature.name}
//                       </td>
//                       {plans.map((plan) => (
//                         <td key={plan.name} className="text-center py-4 px-4">
//                           {typeof plan[feature.key] === 'boolean' ? (
//                             plan[feature.key] ? (
//                               <div className="inline-flex w-6 h-6 rounded-full bg-green-500 items-center justify-center">
//                                 <Check className="w-4 h-4 text-white" />
//                               </div>
//                             ) : (
//                               <div className="inline-flex w-6 h-6 rounded-full bg-gray-300 items-center justify-center">
//                                 <X className="w-4 h-4 text-gray-500" />
//                               </div>
//                             )
//                           ) : (
//                             <span className="text-gray-900 font-semibold">
//                               {plan[feature.key]}
//                             </span>
//                           )}
//                         </td>
//                       ))}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>

//         {/* Footer CTA */}
//         <div className="text-center mt-16">
//           <p className="text-gray-600 text-md mb-4">
//             Need a custom solution? We're here to help.
//           </p>
//           <button className="bg-blue-600 text-white text-xs px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 hover:shadow-xl transform hover:scale-105 transition-all duration-300">
//             Contact Sales Team
//           </button>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes slideUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes fade-in {
//           from {
//             opacity: 0;
//           }
//           to {
//             opacity: 1;
//           }
//         }

//         .animate-fade-in {
//           animation: fade-in 1s ease-out;
//         }
//       `}</style>
//     </div>
//     <Footer />
//     </>
//   );
// }


'use client'
import { useState } from 'react';
import { Check, X, Building2, Users, Zap, ArrowRight } from 'lucide-react';
import Navbar from '../../components/Landing/Navbar'
import Footer from "../../components/Landing/Footer";
import { useRouter } from 'next/navigation';

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState('Starter');
  const [billingPeriod, setBillingPeriod] = useState('monthly');
  const router = useRouter();

  const plans = [
    
    {
      name: 'Starter',
      slug: 'starter',
      description: 'For small teams',
      monthlyPrice: '₹4893',
      yearlyPrice: '₹48,930',
      features: {
        maxOrganizations: '1',
        maxUsers: '3',
        maxCampaigns: '3',
        emailCampaigns: true,
        callCampaigns: false
      }
    },
    {
      name: 'Pro',
      slug: 'pro',
      description: 'For growing businesses',
      monthlyPrice: '₹6453',
      yearlyPrice: '₹64,530',
      features: {
        maxOrganizations: '1',
        maxUsers: '10',
        maxCampaigns: '10',
        emailCampaigns: true,
        callCampaigns: false
      }
    },
    {
      name: 'Enterprise',
      slug: 'enterprise',
      description: 'For large organizations',
      monthlyPrice: '₹8220',
      yearlyPrice: '₹82,200',
      features: {
        maxOrganizations: '1',
        maxUsers: '50',
        maxCampaigns: '50',
        emailCampaigns: true,
        callCampaigns: false
      }
    },
    {
      name: 'Custom Plan',
      slug: 'custom',
      description: 'Tailored for your needs',
      monthlyPrice: '₹89710.28',
      yearlyPrice: '₹8,97,102.8',
      features: {
        maxOrganizations: '1',
        maxUsers: '3',
        maxCampaigns: '3',
        emailCampaigns: true,
        callCampaigns: false
      }
    }
  ];

  const getCardColor = (planName) => {
    if (selectedPlan === planName) {
      if (planName === 'Starter') return 'border-blue-500 bg-blue-50 shadow-blue-100';
      if (planName === 'Pro') return 'border-indigo-500 bg-indigo-50 shadow-indigo-100';
      if (planName === 'Enterprise') return 'border-cyan-500 bg-cyan-50 shadow-cyan-100';
      return 'border-teal-800 bg-teal-50 shadow-teal-100';
    }
    return 'border-gray-200 bg-white';
  };

  const getBadgeColor = (planName) => {
    if (planName === 'Starter') return 'bg-blue-600 text-white';
    if (planName === 'Pro') return 'bg-indigo-600 text-white';
    if (planName === 'Enterprise') return 'bg-cyan-600 text-white';
    return 'bg-teal-600 text-white';
  };

  const getButtonColor = (planName) => {
    if (selectedPlan === planName) {
      if (planName === 'Starter') return 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200';
      if (planName === 'Pro') return 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200';
      if (planName === 'Enterprise') return 'bg-cyan-600 hover:bg-cyan-700 text-white shadow-lg shadow-cyan-200';
      return 'bg-teal-800 hover:bg-teal-900 text-white shadow-lg shadow-teal-200';
    }
    return 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300';
  };


  const handleRoute = (plan) => {
      router.push(`/Purchase/${plan}`);
  }

  return (
   <>
   <Navbar />
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100">
     
      {/* Floating Elements Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <div className="relative container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3 opacity-0 animate-fade-slide-down animation-delay-200">
            AIA Pricing Plans
          </h1>
          <p className="text-sm text-gray-600 max-w-xl mx-auto opacity-0 animate-fade-slide-down animation-delay-400">
            Select the plan that fits your business. Click on any plan to see it highlighted.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12 opacity-0 animate-fade-scale-in animation-delay-600">
          <div className="inline-flex bg-white rounded-lg p-1 shadow-md border border-gray-200">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2 rounded-md text-sm font-semibold transition-all duration-300 ${
                billingPeriod === 'monthly'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-2 rounded-md text-sm font-semibold transition-all duration-300 ${
                billingPeriod === 'yearly'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const isSelected = selectedPlan === plan.name;
            return (
              <div
                key={index}
                onClick={() => setSelectedPlan(plan.name)}
                className={`relative rounded-xl p-6 border-2 transition-all duration-500 cursor-pointer opacity-0 animate-fade-scale-in
                  ${getCardColor(plan.name)}
                  ${isSelected ? 'shadow-2xl transform scale-105 -translate-y-2' : 'shadow-md hover:shadow-xl hover:-translate-y-1'}
                `}
                style={{
                  animationDelay: `${800 + index * 150}ms`
                }}
              >
                {/* Selection Indicator */}
                {isSelected && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 opacity-0 animate-fade-slide-down animation-delay-1000">
                    <span className={`${getBadgeColor(plan.name)} px-4 py-1 rounded-full text-xs font-semibold shadow-lg`}>
                      SELECTED
                    </span>
                  </div>
                )}

                {/* Glow Effect for Selected Card */}
                {isSelected && (
                  <div className="absolute inset-0 rounded-xl opacity-20 blur-2xl animate-pulse-glow"
                    style={{
                      background: plan.name === 'Starter' ? '#3B82F6' : plan.name === 'Pro' ? '#6366F1' : plan.name === 'Enterprise' ? '#00ffff': '#008080'
                    }}
                  ></div>
                )}

                <div className="relative">
                  <div className="mb-5">
                    <h3 className={`text-lg font-semibold mb-1 transition-colors duration-300 ${
                      isSelected 
                        ? plan.name === 'Starter' ? 'text-blue-700' : plan.name === 'Pro' ? 'text-indigo-700' : plan.name==="Enterprise" ? 'text-cyan-700' :'text-teal-900'
                        : 'text-gray-900'
                    }`}>
                      {plan.name}
                    </h3>
                    <p className="text-xs mb-3 text-gray-600">
                      {plan.description}
                    </p>
                    <div className="text-gray-900">
                      <span className={`text-3xl font-bold transition-all duration-300 ${
                        isSelected ? 'animate-number-pop' : ''
                      }`}>
                        {billingPeriod === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                      </span>
                      <span className="text-sm text-gray-500">
                        {billingPeriod === 'monthly' ? '/month' : '/year'}
                      </span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-6">
                    <div className={`flex items-center gap-2 text-xs text-gray-700 transition-all duration-300 ${
                      isSelected ? 'translate-x-1' : ''
                    }`}>
                      <Building2 size={14} className={`flex-shrink-0 transition-colors duration-300 ${
                        isSelected 
                          ? plan.name === 'Starter' ? 'text-blue-600' : plan.name === 'Pro' ? 'text-indigo-600' : 'text-gray-600'
                          : 'text-gray-500'
                      }`} />
                      <span>{plan.features.maxOrganizations} Organization{plan.features.maxOrganizations !== '1' && 's'}</span>
                    </div>

                    <div className={`flex items-center gap-2 text-xs text-gray-700 transition-all duration-300 ${
                      isSelected ? 'translate-x-1' : ''
                    }`}>
                      <Users size={14} className={`flex-shrink-0 transition-colors duration-300 ${
                        isSelected 
                          ? plan.name === 'Starter' ? 'text-blue-600' : plan.name === 'Pro' ? 'text-indigo-600' : 'text-gray-600'
                          : 'text-gray-500'
                      }`} />
                      <span>Up to {plan.features.maxUsers} Users</span>
                    </div>

                    <div className={`flex items-center gap-2 text-xs text-gray-700 transition-all duration-300 ${
                      isSelected ? 'translate-x-1' : ''
                    }`}>
                      <Zap size={14} className={`flex-shrink-0 transition-colors duration-300 ${
                        isSelected 
                          ? plan.name === 'Starter' ? 'text-blue-600' : plan.name === 'Pro' ? 'text-indigo-600' : 'text-gray-600'
                          : 'text-gray-500'
                      }`} />
                      <span>
                        {plan.features.maxCampaigns} Campaign{plan.features.maxCampaigns !== '1' && 's'}
                        {plan.slug === "custom" && '/user'}
                        {billingPeriod === 'yearly' && '/month'}
                      </span>
                    </div>

                    <div className={`flex items-start gap-2 transition-all duration-300 ${
                      isSelected ? 'translate-x-1' : ''
                    }`}>
                      <div className="flex-shrink-0">
                        {plan.features.emailCampaigns ? (
                          <Check size={14} className="text-green-600" />
                        ) : (
                          <X size={14} className="text-gray-400" />
                        )}
                      </div>
                      <span className="text-xs text-gray-700">Emails (Up to 100)</span>
                    </div>

                    <div className={`flex items-start gap-2 transition-all duration-300 ${
                      isSelected ? 'translate-x-1' : ''
                    }`}>
                      <div className="flex-shrink-0">
                        {plan.features.callCampaigns ? (
                          <Check size={14} className="text-green-600" />
                        ) : (
                          <X size={14} className="text-gray-400" />
                        )}
                      </div>
                      <span className="text-xs text-gray-700">Mobile# (Up to 100)</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button
                    className={`w-full py-2.5 px-4 cursor-pointer rounded-lg text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 group
                      ${getButtonColor(plan.name)}
                    `}
                    onClick={() => handleRoute(plan.slug)}
                  >
                    Get Started
                    <ArrowRight size={16} className={`transition-transform duration-300 ${
                      isSelected ? 'translate-x-1' : 'group-hover:translate-x-1'
                    }`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 opacity-0 animate-fade-slide-up animation-delay-1200">
          <p className="text-sm text-gray-600 mb-4">
            Need a custom solution? Our team is ready to help.
          </p>
          <button className="bg-gray-900 cursor-pointer text-white px-8 py-3 rounded-lg text-sm font-semibold hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 inline-flex items-center gap-2 group">
            Talk to Sales
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-slide-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            opacity: 0.2;
          }
          50% {
            opacity: 0.3;
          }
        }

        @keyframes number-pop {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        .animate-fade-slide-down {
          animation: fade-slide-down 0.6s ease-out forwards;
        }

        .animate-fade-slide-up {
          animation: fade-slide-up 0.6s ease-out forwards;
        }

        .animate-fade-scale-in {
          animation: fade-scale-in 0.5s ease-out forwards;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        .animate-number-pop {
          animation: number-pop 0.4s ease-out;
        }

        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }

        .animation-delay-600 {
          animation-delay: 600ms;
        }

        .animation-delay-1000 {
          animation-delay: 200ms;
        }

        .animation-delay-1200 {
          animation-delay: 1200ms;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
    <Footer />
    </>
  );
}