'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from '@/components/Header/Header'
import Sidebar from '@/components/Sidebar/Sidebar'
import MainContent from '@/components/MainContent/MainContent'
import { useDispatch } from 'react-redux'
import { setsection } from '../redux/sectionslice'
import { X, ChevronRight, ChevronLeft, Sparkles, HomeIcon, Mail, NetworkIcon,TableIcon , CheckIcon} from 'lucide-react'
 
// Horizontal Flowchart Component
const ProcessFlowchart = () => {
  return (
    <div className="flex items-center justify-center space-x-3 my-6 px-2">
      {/* Step 1: Onboarding */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col items-center"
      >
        <div className="w-7 h-7 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg">
          <HomeIcon size={12} className="text-white" />
        </div>
        <span className="text-[7px] text-gray-600 mt-1 font-medium text-center">Create Organization</span>
      </motion.div>
 
      {/* Arrow Right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex items-center"
      >
        <ChevronRight size={16} className="text-gray-400" />
      </motion.div>
 
      {/* Step 2: Email Setup */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        className="flex flex-col items-center"
      >
        <div className="w-7 h-7 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
          <Mail size={12} className="text-white" />
        </div>
        <span className="text-[7px] text-gray-600 mt-1 font-medium text-center">Email Setup</span>
      </motion.div>
 
      {/* Arrow Right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex items-center"
      >
        <ChevronRight size={16} className="text-gray-400" />
      </motion.div>
 
      {/* Step 3: Campaign Launch */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.0 }}
        className="flex flex-col items-center"
      >
        <div className="w-7 h-7 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
          <NetworkIcon size={12} className="text-white" />
        </div>
        <span className="text-[7px] text-gray-600 mt-1 font-medium text-center">Launch Campaign</span>
      </motion.div>
 
 
 
      {/* Arrow Right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex items-center"
      >
        <ChevronRight size={16} className="text-gray-400" />
      </motion.div>
 
      {/* Step 3: Campaign Launch */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.0 }}
        className="flex flex-col items-center"
      >
        <div className="w-7 h-7 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
          <TableIcon size={12} className="text-white" />
        </div>
        <span className="text-[7px] text-gray-600 mt-1 font-medium text-center">Lead Generation</span>
      </motion.div>
 
 
      {/* Arrow Right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex items-center"
      >
        <ChevronRight size={16} className="text-gray-400" />
      </motion.div>
 
      {/* Step 3: Campaign Launch */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.0 }}
        className="flex flex-col items-center"
      >
        <div className="w-7 h-7 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
          <CheckIcon size={12} className="text-white" />
        </div>
        <span className="text-[7px] text-gray-600 mt-1 font-medium text-center">Outreach</span>
      </motion.div>
    </div>
  )
}
 
// Simplified Guided Tour Modal Component
const GuidedTourModal = ({ isOpen, onClose, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [org, setOrg] = useState([]);

  useEffect(()=>{
    const org = JSON.parse(localStorage.getItem('plan')) || [];
    setOrg(org);
    console.log(org);
    
  },[]);  

   const userPlan = org?.plan_name || 'Free';
  
 
  // Updated content with campaign process in 3rd step and flowchart in 4th
  const steps = [
    {
      title: "Welcome to AIA",
      subtitle: "As Per Your Plan You Can ",
      description: `Create 1 organizations and ${userPlan === "Free" ? '2' : '5'} campaigns per organization`,
      icon: Sparkles,
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "1. Create Organization",
      description: "Add your product description and company details Onboard > Create Onboard",
      icon: HomeIcon,
      color: "from-green-500 to-green-600"
    },
    {
      title: "2. Email Setup",
      description: "Settings > Communication > Email Settings",
      icon: Mail,
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "3. Campaign Process",
      description: "Create Campaign by entering campaign setup to start Campaign > Create Campaign",
      icon: NetworkIcon,
      color: "from-orange-500 to-orange-600"
    },
    {
      title: "4. Complete Workflow",
      // description: "Follow the complete workflow from organization setup to campaign launch",
      icon: NetworkIcon,
      color: "from-indigo-500 to-indigo-600",
      showFlowchart: true
    }
  ]
 
  const currentStepData = steps[currentStep]
 
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete()
    }
  }
 
  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }
 
  if (!isOpen) return null
 
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden relative"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
          >
            <X size={18} className="text-gray-500" />
          </button>
 
          {/* Progress bar */}
          <div className="h-1 bg-gray-100">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.3 }}
              className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
            />
          </div>
 
          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="p-8 text-center"
            >
              {/* Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${currentStepData.color} flex items-center justify-center`}
              >
                <currentStepData.icon size={24} className="text-white" />
              </motion.div>
 
              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl font-bold text-gray-800 mb-2"
              >
                {currentStepData.title}
              </motion.h2>
 
              {/* Subtitle (only for first step) */}
              {currentStepData.subtitle && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-sm text-blue-600 font-medium mb-4"
                >
                  {currentStepData.subtitle}
                </motion.p>
              )}
 
              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-600 text-sm leading-relaxed mb-4"
              >
                {currentStepData.description}
              </motion.p>
 
              {/* Flowchart for 4th step */}
              {currentStepData.showFlowchart && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <ProcessFlowchart />
                </motion.div>
              )}
 
              {/* Step counter */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex justify-center items-center gap-2 mb-6"
              >
                {steps.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index <= currentStep ? 'bg-blue-500' : 'bg-gray-200'
                    }`}
                  />
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>
 
          {/* Navigation buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="px-8 pb-8 flex items-center justify-between"
          >
            {/* Previous Button */}
            <div className="flex items-center">
              {currentStep > 0 ? (
                <div className="relative group">
                  <button
                    onClick={handlePrevious}
                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-200 hover:scale-110"
                  >
                    <ChevronLeft size={20} className="text-gray-600" />
                  </button>
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                    Previous
                  </div>
                </div>
              ) : (
                <div className="w-10 h-10"></div> // Placeholder for spacing
              )}
            </div>
 
            {/* Skip Tour Button */}
            <button
              onClick={onComplete}
              className="text-sm text-gray-600 hover:text-gray-800 transition-colors px-4 py-2 rounded-lg hover:bg-gray-50"
            >
              Skip Tour
            </button>
 
            {/* Next/Complete Button */}
            <div className="relative group">
              <button
                onClick={handleNext}
                className="p-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white transition-all duration-200 hover:scale-110 shadow-lg hover:shadow-xl"
              >
                {currentStep === steps.length - 1 ? (
                  <CheckIcon size={20} />
                ) : (
                  <ChevronRight size={20} />
                )}
              </button>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                {currentStep === steps.length - 1 ? `I'm good to go` : 'Next'}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
 
// Main Home Component
export default function Home() {
  const [activeSection, setActiveSection] = useState('Dashboard')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(true)
  const [showGuidedTour, setShowGuidedTour] = useState(false)
  const dispatch = useDispatch()
 
  useEffect(() => {
    const tourCompleted = localStorage.getItem('tourCompleted')
    const org_id = JSON.parse(localStorage.getItem("orgId")) || []
    if (org_id?.length === 0 && !tourCompleted) {
      dispatch(setsection("Onboard"))
      setShowGuidedTour(true)
    }
  }, [dispatch])
 
  // Auto-show for testing - remove in production
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setShowGuidedTour(true)
  //   }, 500)
   
  //   return () => clearTimeout(timer)
  // }, [])
 
  const handleTourComplete = () => {
    setShowGuidedTour(false)
    localStorage.setItem('tourCompleted', 'true')
  }
 
  const handleTourClose = () => {
    setShowGuidedTour(false)
  }
 
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Header
        onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMobileMenuOpen={isMobileMenuOpen}
      />
     
      <div className="flex pt-16">
        <AnimatePresence>
          <Sidebar
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
          />
        </AnimatePresence>
       
        <MainContent
          activeSection={activeSection}
          isMobileMenuOpen={isMobileMenuOpen}
        />
      </div>
 
      <GuidedTourModal
        isOpen={showGuidedTour}
        onClose={handleTourClose}
        onComplete={handleTourComplete}
      />
    </div>
  )
}
 