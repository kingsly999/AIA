'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from '@/components/Header/Header'
// import MainContent from '@/components/Projects/MainContent'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useSearchParams } from 'next/navigation'
import dynamic from 'next/dynamic'

const MainContent = dynamic(
  () => import('@/components/Projects/MainContent'),
  { ssr: false }
)

export default function Home() {
    const [activeSection, setActiveSection] = useState('Dashboard')
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(true)
    const [isClient, setIsClient] = useState(false)
    const router = useRouter()
    const params = useSearchParams()

    // Safe parameter extraction with client-side check
    const [execId, setExecId] = useState(null)
    const [curStep, setCurStep] = useState(null)

    useEffect(() => {
        // Set client-side flag and extract params safely
        setIsClient(true)
        setExecId(params.get("execId"))
        setCurStep(params.get("step"))
    }, [params])

    // Show loading state during hydration to prevent hydration mismatch
    if (!isClient) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
                <Header
                    onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    isMobileMenuOpen={isMobileMenuOpen}
                />
                <div className="flex pt-2">
                    <div className="flex-1 p-6">
                        <div className="text-center py-10">Loading...</div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
            <Header
                onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                isMobileMenuOpen={isMobileMenuOpen}
            />

            <div className='pt-20 pl-4 text-black'>
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                    className="relative"
                >
                    <button 
                        className='flex gap-2 text-sm' 
                        onClick={() => {
                            if (typeof window !== 'undefined') {
                                router.back()
                            }
                        }}
                    >
                        <ArrowLeft className='border-2 w-5 h-5 border-black rounded-full' />
                        Back
                    </button>
                </motion.div>
            </div>

            <div className="flex pt-2">
                {/* <AnimatePresence>
                    <Sidebar 
                        activeSection={activeSection}
                        setActiveSection={setActiveSection}
                        isMobileMenuOpen={isMobileMenuOpen}
                        setIsMobileMenuOpen={setIsMobileMenuOpen}
                    />
                </AnimatePresence> */}
                <MainContent execId={execId} step={curStep} />
            </div>
        </div>
    )
}