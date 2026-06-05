import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ToastContainer } from 'react-toastify';
import ReduxProvider from '../app/redux/reduxprovider';
import {OnboardingProvider} from '../app/context/onboardingContext';
import 'react-toastify/dist/ReactToastify.css';

const inter = Inter({ subsets: ['latin'] })



export const metadata: Metadata = {
  title: 'AIA - Sales Agent by Global Knowledge Technologies',
  description: 'A beautiful and responsive dashboard application',

  other: {
    "google-site-verification":
      "fHysnKT7tTvhf8J2x6O2GowT7ZmvLa0rO0-mLSjWgsA",
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
       <ReduxProvider>
      <body className={inter.className}>
        <ToastContainer />
        <OnboardingProvider >
        {children}
        </OnboardingProvider>
        </body>
        </ReduxProvider>
    </html>
  )
}