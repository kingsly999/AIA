// 'use client';

// import { useSearchParams } from 'next/navigation';
// import { Suspense } from 'react';
// import { useRouter } from 'next/navigation';

// function PaymentStatusContent() {
//   const searchParams = useSearchParams();
//   const router = useRouter();
  
//   // Get payment details from URL params
//   const status = searchParams.get('status');
//   const orderId = searchParams.get('order_id');
//   const trackingId = searchParams.get('tracking_id');
//   const amount = searchParams.get('amount');
//   const orderStatus = searchParams.get('order_status');
//   const paymentMode = searchParams.get('payment_mode');
//   const statusMessage = searchParams.get('status_message');
//   const transDate = searchParams.get('trans_date');

//   const isSuccess = status === 'Success' || orderStatus === 'Success';

//   const handleDownloadInvoice = () => {
//     // Implement invoice download logic here
//     // You might want to call an API endpoint to generate and download the invoice
//     console.log('Downloading invoice for order:', orderId);
//     // Example: window.open(`/api/download-invoice?orderId=${orderId}`, '_blank');
//   };

//   const handleRedirect = () => {
//     if (isSuccess) {
//       router.push('/Login');
//     } else {
//       router.push('/');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
//       <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 md:p-12">
//         {isSuccess ? (
//           // Success State
//           <div className="text-center">
//             <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
//               <svg
//                 className="w-12 h-12 text-green-500"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M5 13l4 4L19 7"
//                 />
//               </svg>
//             </div>
            
//             <h1 className="text-3xl font-bold text-gray-800 mb-2">
//               Payment Successful!
//             </h1>
//             <p className="text-gray-600 mb-8">
//               Thank you for your payment. Your transaction has been completed successfully.
//             </p>

//             {/* Payment Details */}
//             <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
//               <h2 className="text-lg font-semibold text-gray-800 mb-4">
//                 Payment Details
//               </h2>
//               <div className="space-y-3">
//                 {orderId && (
//                   <div className="flex justify-between border-b border-gray-200 pb-2">
//                     <span className="text-gray-600">Order ID:</span>
//                     <span className="font-semibold text-gray-800">{orderId}</span>
//                   </div>
//                 )}
//                 {trackingId && (
//                   <div className="flex justify-between border-b border-gray-200 pb-2">
//                     <span className="text-gray-600">Tracking ID:</span>
//                     <span className="font-semibold text-gray-800">{trackingId}</span>
//                   </div>
//                 )}
//                 {amount && (
//                   <div className="flex justify-between border-b border-gray-200 pb-2">
//                     <span className="text-gray-600">Amount:</span>
//                     <span className="font-semibold text-gray-800">₹{amount}</span>
//                   </div>
//                 )}
//                 {paymentMode && (
//                   <div className="flex justify-between border-b border-gray-200 pb-2">
//                     <span className="text-gray-600">Payment Mode:</span>
//                     <span className="font-semibold text-gray-800">{paymentMode}</span>
//                   </div>
//                 )}
//                 {transDate && (
//                   <div className="flex justify-between border-b border-gray-200 pb-2">
//                     <span className="text-gray-600">Transaction Date:</span>
//                     <span className="font-semibold text-gray-800">{transDate}</span>
//                   </div>
//                 )}
//                 {orderStatus && (
//                   <div className="flex justify-between">
//                     <span className="text-gray-600">Status:</span>
//                     <span className="font-semibold text-green-600">{orderStatus}</span>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Action Buttons */}
//             <div className="flex flex-col sm:flex-row gap-4">
//               <button
//                 onClick={handleDownloadInvoice}
//                 className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-200 flex items-center justify-center gap-2"
//               >
//                 <svg
//                   className="w-5 h-5"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//                   />
//                 </svg>
//                 Download Invoice
//               </button>
//               <button
//                 onClick={handleRedirect}
//                 className="flex-1 bg-gray-200 text-gray-800 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-200"
//               >
//                 Go to Login
//               </button>
//             </div>
//           </div>
//         ) : (
//           // Failure State
//           <div className="text-center">
//             <div className="mx-auto w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
//               <svg
//                 className="w-12 h-12 text-red-500"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               </svg>
//             </div>
            
//             <h1 className="text-3xl font-bold text-gray-800 mb-2">
//               Payment Failed
//             </h1>
//             <p className="text-gray-600 mb-6">
//               We're sorry, but your payment could not be processed.
//             </p>

//             {/* Error Details */}
//             {statusMessage && (
//               <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8 text-left">
//                 <h2 className="text-lg font-semibold text-red-800 mb-2">
//                   Error Details
//                 </h2>
//                 <p className="text-red-700">{statusMessage}</p>
//                 {orderId && (
//                   <p className="text-sm text-red-600 mt-3">
//                     Order ID: {orderId}
//                   </p>
//                 )}
//               </div>
//             )}

//             <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
//               <h3 className="font-semibold text-gray-800 mb-2">
//                 What you can do:
//               </h3>
//               <ul className="text-gray-600 space-y-2 list-disc list-inside">
//                 <li>Check your payment details and try again</li>
//                 <li>Ensure you have sufficient funds in your account</li>
//                 <li>Contact your bank if the issue persists</li>
//                 <li>Reach out to our support team for assistance</li>
//               </ul>
//             </div>

//             {/* Action Button */}
//             <button
//               onClick={handleRedirect}
//               className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-200"
//             >
//               Return to Home
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default function PaymentStatusPage() {
//   return (
//     <Suspense fallback={
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading payment status...</p>
//         </div>
//       </div>
//     }>
//       <PaymentStatusContent />
//     </Suspense>
//   );
// }


'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

function PaymentStatusContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isDownloading, setIsDownloading] = useState(false);

  // Parse the data from URL params
  let paymentData = {};
  const dataParam = searchParams.get('data');
  if (dataParam) {
    try {
      const parsedData = JSON.parse(decodeURIComponent(dataParam));
      // Handle nested transactionDetails structure
      paymentData = parsedData.transactionDetails || parsedData;
    } catch (e) {
      console.error('Failed to parse payment data:', e);
    }
  }

  const {
    order_id,
    tracking_id,
    bank_ref_no,
    order_status,
    amount,
    currency,
    billing_name,
    billing_email,
    billing_tel,
    billing_city,
    billing_address,
    billing_state,
    payment_mode,
    card_name,
    trans_date,
    status_message,
    merchant_param1,
    delivery_name,
    delivery_address,
    delivery_city,
    delivery_tel,
  } = paymentData;

  const isSuccess = order_status === 'Success';
  const isAborted = order_status === 'Aborted';

  const handleDownloadInvoice = async () => {
    setIsDownloading(true);
    try {
      console.log('Downloading invoice for order:', order_id);
      // Implement invoice download logic
      // Example: window.open(`/api/download-invoice?orderId=${order_id}`, '_blank');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleRedirect = () => {
    if (isSuccess) {
      router.push('/Login');
    } else {
      router.push('/');
    }
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          {isSuccess ? (
            <>
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Payment Successful
              </h1>
              <p className="text-lg text-gray-600">
                Your transaction has been completed successfully
              </p>
            </>
          ) : (
            <>
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-red-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </div>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Payment {isAborted ? 'Aborted' : 'Failed'}
              </h1>
              <p className="text-lg text-gray-600">
                {isAborted
                  ? 'Your payment has been cancelled'
                  : 'We were unable to process your payment'}
              </p>
            </>
          )}
        </div>

        {/* Status Message */}
        {status_message && !isSuccess && (
          <div className="mb-8 bg-red-50 border border-red-200 rounded-lg p-6">
            <p className="text-red-800 font-medium">{status_message}</p>
          </div>
        )}

        {/* Payment Details Card */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm mb-8">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-900">Order Details</h2>
          </div>

          <div className="px-6 py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-4">
                {order_id && (
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">
                      Order ID
                    </p>
                    <p className="text-base text-gray-900 font-semibold">{order_id}</p>
                  </div>
                )}

                {tracking_id && (
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">
                      Tracking ID
                    </p>
                    <p className="text-base text-gray-900 font-semibold">
                      {tracking_id}
                    </p>
                  </div>
                )}

                {merchant_param1 && (
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">
                      Transaction Type
                    </p>
                    <p className="text-base text-gray-900 font-semibold">
                      {merchant_param1}
                    </p>
                  </div>
                )}

                {trans_date && (
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">
                      Transaction Date
                    </p>
                    <p className="text-base text-gray-900 font-semibold">
                      {trans_date}
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {amount && (
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">
                      Amount
                    </p>
                    <p className="text-2xl text-gray-900 font-bold">
                      ₹{amount}{currency && ` ${currency}`}
                    </p>
                  </div>
                )}

                {payment_mode && (
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">
                      Payment Mode
                    </p>
                    <p className="text-base text-gray-900 font-semibold">
                      {payment_mode}
                    </p>
                  </div>
                )}

                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    Status
                  </p>
                  <div className="inline-block">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                        isSuccess
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {order_status}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bank Reference Info */}
            {bank_ref_no && (
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">
                  Reference Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                  <div>
                    <p className="text-gray-600 font-medium">Bank Reference No</p>
                    <p className="text-gray-900">{bank_ref_no}</p>
                  </div>
                  {card_name && (
                    <div>
                      <p className="text-gray-600 font-medium">Card Type</p>
                      <p className="text-gray-900">{card_name}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Billing Information */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">
                Billing Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3 text-sm">
                  {billing_name && (
                    <div>
                      <p className="text-gray-600 font-medium">Name</p>
                      <p className="text-gray-900">{billing_name}</p>
                    </div>
                  )}
                  {billing_email && (
                    <div>
                      <p className="text-gray-600 font-medium">Email</p>
                      <p className="text-gray-900">{billing_email}</p>
                    </div>
                  )}
                </div>
                <div className="space-y-3 text-sm">
                  {billing_tel && (
                    <div>
                      <p className="text-gray-600 font-medium">Phone</p>
                      <p className="text-gray-900">{billing_tel}</p>
                    </div>
                  )}
                  {billing_city && (
                    <div>
                      <p className="text-gray-600 font-medium">City</p>
                      <p className="text-gray-900">{billing_city}</p>
                    </div>
                  )}
                </div>
              </div>

              {billing_address && billing_address !== 'N/A' && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="text-gray-600 font-medium text-sm">Address</p>
                  <p className="text-gray-900 text-sm">
                    {billing_address}
                    {billing_state && billing_state !== 'NA' && `, ${billing_state}`}
                  </p>
                </div>
              )}
            </div>

            {/* Delivery Information */}
            {delivery_name && delivery_name !== '' && (
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">
                  Delivery Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3 text-sm">
                    {delivery_name && (
                      <div>
                        <p className="text-gray-600 font-medium">Name</p>
                        <p className="text-gray-900">{delivery_name}</p>
                      </div>
                    )}
                    {delivery_tel && (
                      <div>
                        <p className="text-gray-600 font-medium">Phone</p>
                        <p className="text-gray-900">{delivery_tel}</p>
                      </div>
                    )}
                  </div>
                  <div className="space-y-3 text-sm">
                    {delivery_city && (
                      <div>
                        <p className="text-gray-600 font-medium">City</p>
                        <p className="text-gray-900">{delivery_city}</p>
                      </div>
                    )}
                  </div>
                </div>

                {delivery_address && delivery_address !== '' && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-gray-600 font-medium text-sm">Address</p>
                    <p className="text-gray-900 text-sm">
                      {delivery_address}
                      {delivery_city && `, ${delivery_city}`}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          {isSuccess && (
            <>
              <button
                onClick={handleDownloadInvoice}
                disabled={isDownloading}
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 disabled:bg-blue-400 flex items-center justify-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                {isDownloading ? 'Downloading...' : 'Download Invoice'}
              </button>
              <button
                onClick={handleRedirect}
                className="flex-1 bg-gray-200 text-gray-900 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-200"
              >
                Go to Login
              </button>
            </>
          )}

          {!isSuccess && (
            <button
              onClick={handleRedirect}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
            >
              Return to Home
            </button>
          )}
        </div>

        {/* Support Information */}
        {!isSuccess && (
          <div className="mt-8 bg-gray-50 border border-gray-200 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-3">What can you do?</h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1">•</span>
                <span>Review your payment details and try again</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1">•</span>
                <span>Ensure you have sufficient funds in your account</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1">•</span>
                <span>Contact your bank if the issue persists</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1">•</span>
                <span>Reach out to our support team for assistance</span>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PaymentStatusPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading payment status...</p>
          </div>
        </div>
      }
    >
      <PaymentStatusContent />
    </Suspense>
  );
}