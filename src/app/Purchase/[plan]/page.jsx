'use client'
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { axiosPublic } from '@/app/api/constant';
import { toast } from 'react-toastify';

export default function PlanCheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const planSlug = params.plan; // Gets 'starter', 'pro', or 'enterprise' from URL
  
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [billingCycle, setBillingCycle] = useState('yearly');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    password: '',
    organization: '',
    department: '',
    location: '',
    country: 'India',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  // Plan configurations matching your pricing page
  const planConfigs = {
    'starter': {
      id:1,
      name: 'Starter',
    //   monthlyPrice: 29457.35,
    monthlyPrice: 1,
      yearlyPrice: 48930,
      features:{ 
        monthly : ['1 Organization', 'Up to 3 Users', '3 Campaigns', 'Emails (Up to 100)'],
        yearly : ['1 Organization', 'Up to 3 Users', '3 Campaigns/month', 'Emails (Up to 100)']
      }
    },
    'pro': {
      id:2,
      name: 'Pro',
      monthlyPrice: 6453,
      yearlyPrice: 64530,
      features: {
        monthly : ['1 Organizations', 'Up to 10 Users', '10 Campaigns', 'Emails (Up to 100)'],
        yearly : ['1 Organizations', 'Up to 10 Users', '10 Campaigns/month', 'Emails (Up to 100)']
      }
    },
    'enterprise': {
      id:3,
      name: 'Enterprise',
      monthlyPrice: 8220,
      yearlyPrice: 82200,
      features: {
        monthly : ['1 Organizations', 'Up to 50 Users', '50 Campaigns', 'Emails (Up to 100)'],
        yearly : ['1 Organizations', 'Up to 50 Users', '50 Campaigns/month', 'Emails (Up to 100)']
      }
    },
    'custom': {
      id:4,
      name: 'Custom',
      monthlyPrice: 89710.28,
      yearlyPrice: 897102.8,
      features: {
        monthly : ['1 Organizations', 'Up to 3 Users', '3 Campaigns/user', 'Emails (Up to 100)'],
        yearly : ['1 Organizations', 'Up to 3 Users', '3 Campaigns/user/month', 'Emails (Up to 100)']
      }
    }
  };

  useEffect(() => {
    // Load the plan based on URL parameter
    if (planSlug && planConfigs[planSlug]) {
      setSelectedPlan(planConfigs[planSlug]);
    } else {
      // Redirect back to pricing if invalid plan
      router.push('/Plans');
    }
  }, [planSlug, router]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const calculatePrice = () => {
    if (!selectedPlan) return { subtotal: 0, tax: 0, total: 0 };
    
    const subtotal = billingCycle === 'yearly' ? selectedPlan.yearlyPrice : selectedPlan.monthlyPrice;
    const tax = Math.round(subtotal * 0.18); // 18% tax
    const total = subtotal + tax;
    
    return { subtotal, tax, total };
  };

  const { subtotal, tax, total } = calculatePrice();
  const yearlyDiscount = selectedPlan ? Math.round((1 - (selectedPlan.yearlyPrice / (selectedPlan.monthlyPrice * 12))) * 100) : 0;


  const handlePurchase = async() =>{

    const payload = {
  "email":formData.email,
  "planId": selectedPlan.id,
  "offerCode": '',
  "discountPercentage": "",
  "amount": total,
  "finalAmount": total,
  "application_code": "GKT-AIA"
 
}

const signupData = {
     first_name: formData.firstName,
    last_name: formData.lastName,
    email: formData.email,
    phone_no:  formData.mobile,
    password: formData.password,
    department: formData.department,
    organization: formData.organization,
    location: formData.location,
}

 await axiosPublic.post('auth/signup',signupData).then( res =>{
    if(res.data){
    axiosPublic.post(`/user/create-payment`,payload).then((res) => {
            if (res.data) {
                window.open(`${res.data.gateway.url}&encRequest=${res.data.gateway.encRequest}&access_code=${res.data.gateway.access_code}`,
            "_self","noopener,noreferrer"
          ); 
        }
        })
        .catch((error) => {
          toast.error(error.response?.data?.message || 'An error occurred while creating payment.');
          console.error('Error fetching data:', error);
        });
    }
 })
        .catch((error) => {
          toast.error(error.response?.data?.message || 'An error occurred during signup.');
          console.error('Error fetching data:', error);
        });
  }
  if (!selectedPlan) return null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-4">
          <button 
            onClick={() => router.push('/Plans')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-700"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">{selectedPlan.name} plan</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column - Billing & Payment */}
          <div className="space-y-6">
            {/* Billing Cycle Selection */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setBillingCycle('monthly')}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    billingCycle === 'monthly'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      billingCycle === 'monthly' ? 'border-blue-500' : 'border-gray-300'
                    }`}>
                      {billingCycle === 'monthly' && (
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      )}
                    </div>
                    <span className="font-semibold text-gray-900">Monthly</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    ₹{selectedPlan.monthlyPrice}/month + tax
                  </div>
                </button>

                <button
                  onClick={() => setBillingCycle('yearly')}
                  className={`p-4 rounded-lg border-2 transition-all text-left relative ${
                    billingCycle === 'yearly'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 bg-gray-50'
                  }`}
                >
                  {yearlyDiscount > 0 && (
                    <div className="absolute -top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                      Save {yearlyDiscount}%
                    </div>
                  )}
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      billingCycle === 'yearly' ? 'border-blue-500' : 'border-gray-300'
                    }`}>
                      {billingCycle === 'yearly' && (
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      )}
                    </div>
                    <span className="font-semibold text-gray-900">Yearly</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    ₹{selectedPlan.yearlyPrice}/year + tax
                  </div>
                </button>
              </div>
            </div>

            {/* Order Details */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 text-gray-900">Order details</h2>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <div>
                    <div className="font-medium text-gray-900">{selectedPlan.name} plan</div>
                    <div className="text-gray-600 capitalize">{billingCycle}</div>
                  </div>
                  <div className="font-semibold text-gray-900">₹{subtotal}</div>
                </div>

                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium text-gray-900">₹{subtotal}</span>
                  </div>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium text-gray-900">₹{tax}</span>
                </div>

                <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between text-base">
                  <span className="font-semibold text-gray-900">Total due today</span>
                  <span className="font-bold text-gray-900">₹{total}</span>
                </div>
              </div>
            </div>

            {/* User Details */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 text-gray-900">User Details</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">First Name</label>
                    <div className="relative">
                      <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
                        placeholder="First name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
                      placeholder="Last name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">Email Address</label>
                  <div className="relative">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="5" width="18" height="14" rx="2"></rect>
                      <path d="M3 7l9 6 9-6"></path>
                    </svg>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
                      placeholder="your.email@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">Mobile Number</label>
                  <div className="relative">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

              {/*  <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">Password</label>
                  <div className="relative">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-10 py-2.5 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
                      placeholder="Create a strong password"
                    />
                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer hover:text-gray-600" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  </div>
                </div>*/}
                <div>
  <label className="block text-sm font-medium mb-2 text-gray-700">Password</label>
  <div className="relative">
    <svg
      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>

    <input
      type={showPassword ? 'text' : 'password'}
      name="password"
      value={formData.password}
      onChange={handleInputChange}
      className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-10 py-2.5 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
      placeholder="Create a strong password"
    />

    {/* Toggle Eye Icon */}
    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
    >
      {showPassword ? (
        // Eye-off icon
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
          <circle cx="12" cy="12" r="3"></circle>
        </svg>
      ) : (
        // Eye icon
        
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.31 21.31 0 0 1 5.06-6.88M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a21.23 21.23 0 0 1-2.44 3.34" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
      )}
    </button>
  </div>
</div>


                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Organization</label>
                    <div className="relative">
                      <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="7" height="7"></rect>
                        <rect x="14" y="3" width="7" height="7"></rect>
                        <rect x="14" y="14" width="7" height="7"></rect>
                        <rect x="3" y="14" width="7" height="7"></rect>
                      </svg>
                      <input
                        type="text"
                        name="organization"
                        value={formData.organization}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
                        placeholder="Company name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Department</label>
                    <div className="relative">
                      <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                        <polyline points="9 22 9 12 15 12 15 22"></polyline>
                      </svg>
                      <select
                        name="department"
                        value={formData.department}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-colors text-gray-900 appearance-none cursor-pointer"
                      >
                        <option value="">Select department</option>
                        <option>Engineering</option>
                        <option>Sales</option>
                        <option>Marketing</option>
                        <option>HR</option>
                        <option>Finance</option>
                      </select>
                      <svg className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                        <path d="M6 9L1 4h10z"></path>
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">Location</label>
                  <div className="relative">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
                      placeholder="City, Country"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors shadow-lg hover:shadow-xl" onClick={handlePurchase}>
              Complete Purchase
            </button>
          </div>

          {/* Right Column - Plan Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm sticky top-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-900">{selectedPlan.name} plan includes</h2>
              <ul className="space-y-3">
                {selectedPlan.features[billingCycle].map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check size={18} className="text-blue-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}