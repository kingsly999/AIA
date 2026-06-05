// "use client"
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import EmailCampaignSettings from "./EmailCampaignSettings";
// import LeadsTable from './LeadsTable';
// import { axiosPublic } from "@/app/api/constant";
// import MarketAnalysis from './MarketAnalysisReport';
// import TrackTable from './TrackerTable';
// import CampaignData from './CampaignData';
// import { ChevronLeft, ChevronRight } from "lucide-react";
 
// const ProgressStepsPage = ({execId, step}) => {
//   const [currentStep, setCurrentStep] = useState(0);
//   const [enabledSteps, setEnabledSteps] = useState(new Set()); 
//   const [executionStatus, setExecutionStatus] = useState(null);
//   const [executionSubStatus, setExecutionSubStatus] = useState(null);
//   const [activeProcessStep, setActiveProcessStep] = useState(null);
//   const [marketResearchSubSteps, setMarketResearchSubSteps] = useState(new Set());
//     const [isOpen, setIsOpen] = useState(false);
 
//   // Market research sub-steps mapping
//   const marketResearchSteps = [
//     'market_segment updated',
//     'market_context updated',
//     'client_org_research updated', 
//     'prospect_research updated',
//     'target_org_research updated'
//   ];

//   const statusToStepMap = {
//     'active': 0,
//     'Market Research': 1,
//     'Lead Generation': 2,
//     'Campaign Strategy': 3,
//     'Campaign Outreach': 4,
//     // 'Campaign Paused': 3,
//     // 'Campaign Cancelled': 3, // Special case - all completed
//     // 'Campaign Closed': 3    // Special case - all completed
//   };  

//   useEffect(() => {
//     setCurrentStep(statusToStepMap[step] || 0);
//   }, [step]);

//   const steps = [
//     {
//       id: "campaign_details",
//       title: "Campaign Details",
//       description: "Display campaign overview and details",
//       content: null,
//       useComponent: true,
//       icon: "📊",
//       statusKey: "Campaign Details" 
//     },
//     {
//       id: "market_research",
//       title: "Market Research",
//       description: "Analyzing market trends and identifying target opportunities",
//       content: null,
//       useComponent: true,
//       icon: "📊",
//       statusKey: "Market Research"
//     },
//     {
//       id: "lead_gen",
//       title: "Lead Generation",
//       description: "Generating and qualifying potential leads",
//       content: null,
//       icon: "🎯",
//       useComponent: true,
//       statusKey: "Lead Generation"
//     },
//     {
//       id: "campaign_settings",
//       title: "Campaign Settings",
//       description: "",
//       content: null,
//       icon: "⚙️",
//       useComponent: true,
//       statusKey: "Campaign Strategy"
//     },
//     {
//       id: "outreach",
//       title: "Outreach",
//       description: "",
//       content: null,
//       icon: "⚙️",
//       useComponent: true,
//       statusKey: "Outreach"
//     },
//   ];
 
//   // Function to determine which steps should be enabled based on status and sub_status
//   const updateEnabledSteps = (status, subStatus) => {
//     const currentStatusIndex = statusToStepMap[status];
   
//     if (currentStatusIndex !== undefined) {
//       // Special case: Campaign cancelled or closed - all steps are completed
//       if (status === 'Campaign Cancelled' || status === 'Campaign Closed') {
//         setEnabledSteps(new Set([0, 1, 2, 3,4]));
//         setActiveProcessStep(null);
//         setMarketResearchSubSteps(new Set());
//         return;
//       }

//       // Handle Market Research status
//       if (status === 'Market Research') {
//         if (subStatus === 'Completed') {
//           // Market Research is completed - enable Lead Generation step (step 2)
//           setEnabledSteps(new Set([0, 1, 2]));
//           setActiveProcessStep(null);
//           setMarketResearchSubSteps(new Set());
//         } else if (subStatus === 'Failed' || subStatus === 'Error' || subStatus === null) {
//           setEnabledSteps(new Set([0, 1]));
//         } else {
//           setEnabledSteps(new Set([0, 1]));
//         }
        
//         if (subStatus === 'Failed' || subStatus === 'Error' || subStatus === null) {
//           // Market Research failed
//           setActiveProcessStep(1);
//           setMarketResearchSubSteps(new Set());
//         } else if (marketResearchSteps.includes(subStatus)) {
//           // Market Research sub-step completed
//           setMarketResearchSubSteps(prev => {
//             const newSubSteps = new Set(prev);
//             newSubSteps.add(subStatus);
//             return newSubSteps;
//           });
//           setActiveProcessStep(1);
//         } else if (subStatus === 'In Progress') {
//           // Market Research in progress
//           setActiveProcessStep(1);
//         }
//       }
//       // Handle other statuses
//       else {
//         // Enable all steps up to current status
//         const newEnabledSteps = new Set();
//         for (let i = 0; i <= currentStatusIndex; i++) {
//           newEnabledSteps.add(i);
//         }
//         setEnabledSteps(newEnabledSteps);

//         // Clear market research sub-steps when moving beyond market research
//         setMarketResearchSubSteps(new Set());

//         if (subStatus === 'Completed') {
//           // Current step is completed, no active processing step
//           setActiveProcessStep(null);
//         } else if (subStatus === 'In Progress') {
//           // Current step is in progress
//           setActiveProcessStep(currentStatusIndex);
//         } else if (subStatus === 'Error' || subStatus === 'Failed') {
//           // Current step has error
//           setActiveProcessStep(currentStatusIndex);
//         }
//       }
//     }
//   };
 
//   // Fetch execution status every 5 seconds
//   useEffect(() => {
//     let intervalId;
   
//     const fetchStatus = () => {
//       if (execId) {
//         axiosPublic.get(`project/execution-status/${execId}`)
//           .then(res => {
//             if (res.data.status === "Campaign Outreach" && res.data.subStatus === "Completed" || res.data.status === "Campaign Outreach" && res.data.subStatus === "Cancelled") {
//               clearInterval(intervalId);
//             }
            
//             console.log('Status update:', res.data);
//             setExecutionStatus(res.data.status);
//             setExecutionSubStatus(res.data.sub_status);
           
//             if (res.data && res.data.status) {
//               updateEnabledSteps(res.data.status, res.data.sub_status);
//             }
//           })
//           .catch(error => {
//             console.error('Error fetching execution status:', error);
//           });
//       }
//     };
   
//     // Initial fetch
//     fetchStatus();
   
//     // Set up interval for polling every 5 seconds
//     intervalId = setInterval(fetchStatus, 5000);
   
//     // Cleanup interval on component unmount
//     return () => {
//       if (intervalId) {
//         clearInterval(intervalId);
//       }
//     };
//   }, [execId]);
 
//   // Handle step click - only allow if step is enabled
//   const handleStepClick = (stepIndex) => {
//     if (enabledSteps.has(stepIndex)) {
//       setCurrentStep(stepIndex);
//     }
//   };

//   // Helper function to determine step state
//   const getStepState = (stepIndex) => {
//     const isEnabled = enabledSteps.has(stepIndex);
//     const currentStatusIndex = statusToStepMap[executionStatus];
    
//     // Special case: Campaign cancelled or closed - all steps completed
//     if (executionStatus === 'Campaign Outreach' && (executionSubStatus === 'Completed' || executionSubStatus === 'Cancelled')) {
//       return { state: 'completed', isEnabled: true };
//     }
    
//     // Special handling for market research (step 1)
//     if (stepIndex === 1) {
//       if (executionStatus === 'Market Research') {
//         if (executionSubStatus === 'Completed') {
//           return { state: 'completed', isEnabled: true };
//         } else if (executionSubStatus === 'Failed' || executionSubStatus === 'Error') {
//           return { state: 'error', isEnabled: true };
//         } else if (marketResearchSubSteps.size > 0 || executionSubStatus === 'In Progress') {
//           return { state: 'processing', isEnabled: true };
//         }
//       } else if (currentStatusIndex > 1) {
//         // We're past market research, so it's completed
//         return { state: 'completed', isEnabled: true };
//       }
//     }

//     if (stepIndex === 2) {
//       if (executionStatus === 'Market Research') {
//         if (executionSubStatus === 'Completed') {
//           return { state: 'processing', isEnabled: true };
//         } 
//       } 
//     }
    
//     // Handle other steps
//     if (stepIndex < currentStatusIndex) {
//       // Steps before current status are completed
//       return { state: 'completed', isEnabled: true };
//     } else if (stepIndex === currentStatusIndex) {
//       // Current step based on sub_status
//       if (executionSubStatus === 'Completed') {
//         return { state: 'completed', isEnabled: true };
//       } else if (executionSubStatus === 'Error' || executionSubStatus === 'Failed') {
//         return { state: 'error', isEnabled: true };
//       } else if (executionSubStatus === 'In Progress') {
//         return { state: 'processing', isEnabled: true };
//       } else {
//         return { state: 'enabled', isEnabled: true };
//       }
//     } else {
//       // Future steps are disabled
//       return { state: 'disabled', isEnabled: false };
//     }
    
//     return { state: isEnabled ? 'enabled' : 'disabled', isEnabled };
//   };
 
//   return (
//     <div className="min-h-screen min-w-full bg-white p-4">
//       <div className="w-full mx-auto flex flex-col md:flex-row gap-5">
//        <div className="mb-1 md:sticky md:top-20 md:self-start">
//         <div className="md:hidden">
//           <div className="grid grid-cols-2 gap-3">
//             {steps.map((step, i) => {
//               const { state, isEnabled } = getStepState(i);
//               const isActive = i === currentStep;
//               const isCompleted = state === 'completed';
//               const isProcessing = state === 'processing';
//               const hasError = state === 'error';
//               const isDisabled = !isEnabled;
             
//               return (
//                 <motion.div
//                   key={step.id}
//                   initial={{ opacity: 0, y: -10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: i * 0.05 }}
//                   className="relative"
//                 >
//                   <button
//                     onClick={() => handleStepClick(i)}
//                     disabled={isDisabled}
//                     className={`w-full text-center p-3 rounded-lg border transition-all duration-200 group ${
//                       isDisabled
//                         ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-60'
//                         : hasError
//                           ? 'bg-red-500 text-white border-red-500 shadow-md cursor-pointer'
//                           : isProcessing
//                             ? 'bg-yellow-500 text-white border-yellow-500 shadow-md cursor-pointer animate-pulse'
//                             : isActive
//                               ? 'bg-green-500 text-white border-2 border-black shadow-md cursor-pointer'
//                               : isCompleted
//                                 ? 'bg-green-500 text-white border-green-500 shadow-sm cursor-pointer'
//                                 : 'bg-white text-gray-600 border-gray-100 hover:border-gray-200 hover:shadow-sm cursor-pointer'
//                     }`}
//                   >
//                     <div className="flex flex-col items-center space-y-2">
//                       <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
//                         isDisabled
//                           ? 'bg-gray-200 text-gray-400'
//                           : hasError
//                             ? 'bg-white text-red-500'
//                             : isProcessing
//                               ? 'bg-white text-yellow-500'
//                               : isActive
//                                 ? 'bg-white text-blue-600'
//                                 : isCompleted
//                                   ? 'bg-white text-green-500'
//                                   : 'bg-gray-100 text-gray-500'
//                       }`}>
//                         {hasError ? (
//                           '✗'
//                         ) : isProcessing ? (
//                           <motion.div
//                             animate={{ rotate: 360 }}
//                             transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
//                           >
//                             ⟳
//                           </motion.div>
//                         ) : isCompleted ? (
//                           <motion.span
//                             initial={{ scale: 0 }}
//                             animate={{ scale: 1 }}
//                           >
//                             ✓
//                           </motion.span>
//                         ) : (
//                           <span>{i + 1}</span>
//                         )}
//                       </div>
//                       <div className="min-w-0">
//                         <h3 className="font-semibold text-xs leading-tight">
//                           {step.title}
//                         </h3>
//                         {isProcessing && (
//                           <p className="text-xs opacity-90 mt-1">In Progress...</p>
//                         )}
//                         {hasError && (
//                           <p className="text-xs opacity-90 mt-1">Error</p>
//                         )}
//                       </div>
//                     </div>

//                     {i === 1 && marketResearchSubSteps.size > 0 && (
//                       <div className="flex justify-center space-x-1 mt-2">
//                         {marketResearchSteps.map((subStep, subIndex) => (
//                           <div
//                             key={subStep}
//                             className={`w-2 h-2 rounded-full transition-all duration-300 ${
//                               marketResearchSubSteps.has(subStep)
//                                 ? 'bg-white'
//                                 : 'bg-yellow-300 opacity-50'
//                             }`}
//                           />
//                         ))}
//                       </div>
//                     )}
//                   </button>
                 
//                   {isDisabled && (
//                     <div className="absolute top-1 right-1 bg-gray-300 rounded-full p-1">
//                       <svg className="w-3 h-3 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
//                         <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
//                       </svg>
//                     </div>
//                   )}
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>

// <div className="hidden md:block">
//    <motion.div
//         animate={{ width: isOpen ? 280 : 60 }}
//         transition={{ duration: 0.4, type: "spring" }}
//         className="relative h-screen bg-green-50 shadow-lg flex flex-col overflow-hidden"
//       >
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className={`absolute top-1/2 -translate-y-1/2 ${isOpen ? "right-1" : "right-4"} z-20 bg-blue-400 rounded-full shadow-md w-6 h-6 flex items-center justify-center text-white`}
//         >
//           {isOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
//         </button>

//         <AnimatePresence>
//           {isOpen && (
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: -20 }}
//               transition={{ duration: 0.3 }}
//               className="relative flex flex-col pl-5 mt-10"
//             >
//               <div className="absolute left-[14.2px] ml-1 top-0 bottom-0 w-1 bg-gray-200">
//                 <div
//                   className="bg-green-300 w-1 transition-all duration-500"
//                   style={{
//                     height: `${(currentStep / (steps.length - 1)) * 100}%`,
//                   }}
//                 />
//               </div>

//               {steps.map((step, i) => {
//                 const { state, isEnabled } = getStepState(i);
//                 const isActive = i === currentStep;
//                 const isCompleted = state === "completed";
//                 const isProcessing = state === "processing";
//                 const isDisabled = !isEnabled;

//                 return (
//                   <motion.div
//                     key={step.id}
//                     initial={{ opacity: 0, y: -10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: i * 0.05 }}
//                     className="relative flex items-start mb-8"
//                   >
//                     {/* Step circle */}
//                     <div className="absolute -translate-x-1/2">
//                       <div
//                         className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
//                           ${
//                             isCompleted
//                               ? "bg-white border-green-500 text-green-500 ring-4 ring-green-200"
//                               : isProcessing
//                               ? "bg-yellow-300 ring-4 border-yellow-500 ring-yellow-200 text-gray-600"
//                               : isActive
//                               ? "bg-white border-blue-500 ring-4 ring-blue-200"
//                               : "bg-white border-gray-300"
//                           }`}
//                       >
//                         {isCompleted ? "✓" : isProcessing ? "⟳" : ""}
//                       </div>
//                     </div>

//                     <button
//                       onClick={() => handleStepClick(i)}
//                       disabled={isDisabled}
//                       className={`ml-6 p-3 rounded-lg border transition-all duration-200 w-[200px] text-left
//                         ${
//                           isDisabled
//                             ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
//                             : isProcessing
//                             ? "bg-yellow-50 text-yellow-500"
//                             : isActive
//                             ? "bg-green-50 text-green-500 border-black font-semibold"
//                             : isCompleted
//                             ? "bg-green-50 text-green-600 border-green-200"
//                             : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
//                         }`}
//                     >
//                       <h3 className="font-semibold text-sm">{step.title}</h3>
//                       {step.description && (
//                         <p className="text-[10px] opacity-80 mt-1">{step.description}</p>
//                       )}
//                     </button>
//                   </motion.div>
//                 );
//               })}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.div>
// </div>


//       </div>

//         {/* Second Row - Active Step Content */}
//                <div className={`${isOpen ? "w-full":"w-full md:max-w-lg xl:max-w-6xl"}`}>
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={currentStep}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.3 }}
//               className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
//             >
//               {/* Detailed content */}
//               {steps[currentStep]?.useComponent ? (
//                 <div className="min-h-80">
//                   {steps[currentStep].id === 'campaign_details' && <CampaignData execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} isOpen={isOpen} />}
//                   {steps[currentStep].id === 'lead_gen' && <LeadsTable execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} isOpen={isOpen} />}
//                   {steps[currentStep].id === 'campaign_settings' && <EmailCampaignSettings execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} isOpen={isOpen}/>}
//                   {steps[currentStep].id === 'market_research' && <MarketAnalysis execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} isOpen={isOpen} />}
//                   {steps[currentStep].id === 'outreach' && <TrackTable execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} isOpen={isOpen} />}
//                 </div>
//               ) : (
//                 <div className="bg-gray-50 rounded-lg p-6 border border-gray-100">
//                   <p className="text-gray-700 leading-relaxed text-sm">
//                     {steps[currentStep].content}
//                   </p>
//                 </div>
//               )}
//             </motion.div>
//           </AnimatePresence>
//         </div>
//       </div>
//     </div>
//   );
// };
 
// export default ProgressStepsPage;

// "use client"
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import EmailCampaignSettings from "./EmailCampaignSettings";
// import LeadsTable from './LeadsTable';
// import { axiosPublic } from "@/app/api/constant";
// import MarketAnalysis from './MarketAnalysisReport';
// import TrackTable from './TrackerTable';
// import CampaignData from './CampaignData';
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { useMemo } from "react";
 
// const ProgressStepsPage = ({execId, step}) => {
//   const [currentStep, setCurrentStep] = useState(0);
//   const [enabledSteps, setEnabledSteps] = useState(new Set()); 
//   const [executionStatus, setExecutionStatus] = useState(null);
//   const [executionSubStatus, setExecutionSubStatus] = useState(null);
//   const[agentStatus,setAgentStatus]=useState(null);
//   const [activeProcessStep, setActiveProcessStep] = useState(null);
//   const [marketResearchSubSteps, setMarketResearchSubSteps] = useState(new Set());
//   const [isOpen, setIsOpen] = useState(true);

 
//   // Market research sub-steps mapping
//   const marketResearchSteps = [
//     'market_segment updated',
//     'market_context updated',
//     'client_org_research updated', 
//     'prospect_research updated',
//     'target_org_research updated'
//   ];

//   const statusToStepMap = {
//     'active': 0,
//     'Market Research': 1,
//     'Lead Generation': 2,
//     'Campaign Strategy': 3,
//     'Campaign Outreach': 4,
//   };  

//   useEffect(() => {
//     setCurrentStep(statusToStepMap[step] || 0);
//   }, [step]);

//   const steps = useMemo(() =>[
//     {
//       id: "campaign_details",
//       title: "Campaign Details",
//       description: "Display campaign overview and details",
//       content: null,
//       useComponent: true,
//       icon: "📊",
//       statusKey: "Campaign Details" 
//     },
//     {
//       id: "market_research",
//       title: "Market Research",
//       description: "Analyzing market trends and identifying target opportunities",
//       content: null,
//       useComponent: true,
//       icon: "📊",
//       statusKey: "Market Research"
//     },
//     {
//       id: "lead_gen",
//       title: "Lead Generation",
//       description: "Generating and qualifying potential leads",
//       content: null,
//       icon: "🎯",
//       useComponent: true,
//       statusKey: "Lead Generation"
//     },
//     {
//       id: "campaign_settings",
//       title: "Campaign Settings",
//       description: "",
//       content: null,
//       icon: "⚙️",
//       useComponent: true,
//       statusKey: "Campaign Strategy"
//     },
//     {
//       id: "outreach",
//       title: "Outreach",
//       description: "",
//       content: null,
//       icon: "⚙️",
//       useComponent: true,
//       statusKey: "Outreach"
//     },
//   ],[]);
 
//   // Function to determine which steps should be enabled based on status and sub_status
//   const updateEnabledSteps = (status, subStatus) => {
//     const currentStatusIndex = statusToStepMap[status];
   
//     if (currentStatusIndex !== undefined) {
//       // Special case: Campaign cancelled or closed - all steps are completed
//       if (status === 'Campaign Cancelled' || status === 'Campaign Closed') {
//         setEnabledSteps(new Set([0, 1, 2, 3, 4]));
//         setActiveProcessStep(null);
//         setMarketResearchSubSteps(new Set());
//         return;
//       }

//       // Handle Market Research status
//       if (status === 'Market Research') {
//         if (subStatus === 'Completed') {
//           // Market Research is completed - enable Lead Generation step (step 2)
//           setEnabledSteps(new Set([0, 1, 2]));
//           setActiveProcessStep(null);
//           setMarketResearchSubSteps(new Set());
//         } else if (subStatus === 'Failed' || subStatus === 'Error' || subStatus === null) {
//           setEnabledSteps(new Set([0, 1]));
//           setActiveProcessStep(1); // Set active step for error display
//         } else {
//           setEnabledSteps(new Set([0, 1]));
//         }
        
//         if (subStatus === 'Failed' || subStatus === 'Error') {
//           // Market Research failed - ensure step 1 is marked as error
//           setActiveProcessStep(1);
//           setMarketResearchSubSteps(new Set());
//         } else if (marketResearchSteps.includes(subStatus)) {
//           // Market Research sub-step completed
//           setMarketResearchSubSteps(prev => {
//             const newSubSteps = new Set(prev);
//             newSubSteps.add(subStatus);
//             return newSubSteps;
//           });
//           setActiveProcessStep(1);
//         } else if (subStatus === 'In Progress') {
//           // Market Research in progress
//           setActiveProcessStep(1);
//         }
//       }
//       // Handle other statuses
//       else {
//         // Enable all steps up to current status
//         const newEnabledSteps = new Set();
//         for (let i = 0; i <= currentStatusIndex; i++) {
//           newEnabledSteps.add(i);
//         }
//         setEnabledSteps(newEnabledSteps);

//         // Clear market research sub-steps when moving beyond market research
//         setMarketResearchSubSteps(new Set());

//         if (subStatus === 'Completed') {
//           // Current step is completed, no active processing step
//           setActiveProcessStep(null);
//         } else if (subStatus === 'In Progress') {
//           // Current step is in progress
//           setActiveProcessStep(currentStatusIndex);
//         } else if (subStatus === 'Error' || subStatus === 'Failed') {
//           // Current step has error
//           setActiveProcessStep(currentStatusIndex);
//         }
//       }
//     }
//   };
 
//   // Fetch execution status every 5 seconds
//   useEffect(() => {
//   let intervalId;

//   const fetchStatus = () => {
//     if (execId) {
//       axiosPublic.get(`project/execution-status/${execId}`)
//         .then(res => {
//           console.log(res.data);
//           const newStatus = res.data.status;
//           const newSubStatus = res.data.sub_status;
//           const newAgentStatus = res.data.agent_status;

//           // ✅ Only update if values actually changed
//           setExecutionStatus(prev => {
//             if (prev !== newStatus) return newStatus;
//             return prev;
//           });
//           setExecutionSubStatus(prev => {
//             if (prev !== newSubStatus) return newSubStatus;
//             return prev;
//           });
//           setAgentStatus(prev => {
//             if (prev !== newAgentStatus) return newAgentStatus;
//             return prev;
//           });

//           // ✅ Update enabled steps only if status OR subStatus changed
//           if (newStatus !== executionStatus || newSubStatus !== executionSubStatus) {
//             updateEnabledSteps(newStatus, newSubStatus);
//           }

//           // Stop polling only when outreach completed/cancelled
//           if (
//             newStatus === "Campaign Outreach" &&
//             (newSubStatus === "Completed" || newSubStatus === "Cancelled")
//           ) {
//             clearInterval(intervalId);
//           }
//         })
//         .catch(error => {
//           console.error('Error fetching execution status:', error);
//         });
//     }
//   };

//   fetchStatus();
//   intervalId = setInterval(fetchStatus, 5000);

//   return () => {
//     if (intervalId) clearInterval(intervalId);
//   };
// }, [execId, executionStatus, executionSubStatus]);

 
//   // Handle step click - only allow if step is enabled
//   const handleStepClick = (stepIndex) => {
//     if (enabledSteps.has(stepIndex)) {
//       setCurrentStep(stepIndex);
//     }
//   };

//   // Helper function to determine step state - IMPROVED ERROR HANDLING
//   const getStepState = (stepIndex) => {
//     const isEnabled = enabledSteps.has(stepIndex);
//     const currentStatusIndex = statusToStepMap[executionStatus];
    
//     // Debug logging
    
//     // Special case: Campaign cancelled or closed - all steps completed
//     if (executionStatus === 'Campaign Outreach' && (executionSubStatus === 'Completed' || executionSubStatus === 'Cancelled')) {
//       return { state: 'completed', isEnabled: true };
//     }
    
//     // Check for error states first (before other logic)
//     if (currentStatusIndex === stepIndex && (executionSubStatus === 'Failed' || executionSubStatus === 'Error')) {
//       return { state: 'error', isEnabled: true };
//     }
    
//     // Special handling for market research (step 1)
//     if (stepIndex === 1) {
//       if (executionStatus === 'Market Research') {
//         if (executionSubStatus === 'Failed' || executionSubStatus === 'Error') {
//           return { state: 'error', isEnabled: true };
//         } else if (executionSubStatus === 'Completed') {
//           return { state: 'completed', isEnabled: true };
//         } else if (marketResearchSubSteps.size > 0 || executionSubStatus === 'In Progress') {
//           return { state: 'processing', isEnabled: true };
//         }
//       } else if (currentStatusIndex > 1) {
//         // We're past market research, so it's completed
//         return { state: 'completed', isEnabled: true };
//       }
//     }

//     if (stepIndex === 2) {
//       if (executionStatus === 'Market Research') {
//         if (executionSubStatus === 'Completed') {
//           return { state: 'processing', isEnabled: true };
//         } 
//       } else if (executionStatus === 'Lead Generation') {
//         if (executionSubStatus === 'Failed' || executionSubStatus === 'Error') {
//           return { state: 'error', isEnabled: true };
//         } else if (executionSubStatus === 'Completed') {
//           return { state: 'completed', isEnabled: true };
//         } else if (executionSubStatus === 'In Progress') {
//           return { state: 'processing', isEnabled: true };
//         }
//       }
//     }
    
//     // Handle other steps
//     if (stepIndex < currentStatusIndex) {
//       // Steps before current status are completed
//       return { state: 'completed', isEnabled: true };
//     } else if (stepIndex === currentStatusIndex) {
//       // Current step based on sub_status
//       if (executionSubStatus === 'Failed' || executionSubStatus === 'Error') {
//         return { state: 'error', isEnabled: true };
//       } else if (executionSubStatus === 'Completed') {
//         return { state: 'completed', isEnabled: true };
//       } else if (executionSubStatus === 'In Progress') {
//         return { state: 'processing', isEnabled: true };
//       } else {
//         return { state: 'enabled', isEnabled: true };
//       }
//     } else {
//       // Future steps are disabled
//       return { state: 'disabled', isEnabled: false };
//     }
    
//     return { state: isEnabled ? 'enabled' : 'disabled', isEnabled };
//   };
 
//   return (
//     <div className="min-h-screen min-w-full bg-white p-4">
//       <div className="w-full mx-auto overflow-hidden flex flex-col md:flex-row gap-5">
//        <div className="mb-1">
//         <div className="md:hidden">
//           <div className="grid grid-cols-2 gap-3">
//             {steps.map((step, i) => {
//               const { state, isEnabled } = getStepState(i);
//               const isActive = i === currentStep;
//               const isCompleted = state === 'completed';
//               const isProcessing = state === 'processing';
//               const hasError = state === 'error';
//               const isDisabled = !isEnabled;
             
//               return (
//                 <motion.div
//                   key={step.id}
//                   initial={{ opacity: 0, y: -10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: i * 0.05 }}
//                   className="relative"
//                 >
//                   <button
//                     onClick={() => handleStepClick(i)}
//                     disabled={isDisabled}
//                     className={`w-full text-center p-3 rounded-lg border transition-all duration-200 group ${
//                       isDisabled
//                         ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-60'
//                         : hasError
//                           ? 'bg-red-500 text-white border-red-500 shadow-md cursor-pointer'
//                           : isProcessing
//                             ? 'bg-yellow-500 text-white border-yellow-500 shadow-md cursor-pointer animate-pulse'
//                             : isActive
//                               ? 'bg-green-500 text-white border-2 border-black shadow-md cursor-pointer'
//                               : isCompleted
//                                 ? 'bg-green-500 text-white border-green-500 shadow-sm cursor-pointer'
//                                 : 'bg-white text-gray-600 border-gray-100 hover:border-gray-200 hover:shadow-sm cursor-pointer'
//                     }`}
//                   >
//                     <div className="flex flex-col items-center space-y-2">
//                       <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
//                         isDisabled
//                           ? 'bg-gray-200 text-gray-400'
//                           : hasError
//                             ? 'bg-white text-red-500'
//                             : isProcessing
//                               ? 'bg-white text-yellow-500'
//                               : isActive
//                                 ? 'bg-white text-blue-600'
//                                 : isCompleted
//                                   ? 'bg-white text-green-500'
//                                   : 'bg-gray-100 text-gray-500'
//                       }`}>
//                         {hasError ? (
//                           '✗'
//                         ) : isProcessing ? (
//                           <motion.div
//                             animate={{ rotate: 360 }}
//                             transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
//                           >
//                             ⟳
//                           </motion.div>
//                         ) : isCompleted ? (
//                           <motion.span
//                             initial={{ scale: 0 }}
//                             animate={{ scale: 1 }}
//                           >
//                             ✓
//                           </motion.span>
//                         ) : (
//                           <span>{i + 1}</span>
//                         )}
//                       </div>
//                       <div className="min-w-0">
//                         <h3 className="font-semibold text-xs leading-tight">
//                           {step.title}
//                         </h3>
//                         {isProcessing && (
//                           <p className="text-xs opacity-90 mt-1">In Progress...</p>
//                         )}
//                         {hasError && (
//                           <p className="text-xs opacity-90 mt-1 font-medium">Failed</p>
//                         )}
//                       </div>
//                     </div>

//                     {i === 1 && marketResearchSubSteps.size > 0 && !hasError && (
//                       <div className="flex justify-center space-x-1 mt-2">
//                         {marketResearchSteps.map((subStep, subIndex) => (
//                           <div
//                             key={subStep}
//                             className={`w-2 h-2 rounded-full transition-all duration-300 ${
//                               marketResearchSubSteps.has(subStep)
//                                 ? 'bg-white'
//                                 : 'bg-yellow-300 opacity-50'
//                             }`}
//                           />
//                         ))}
//                       </div>
//                     )}
//                   </button>
                 
//                   {isDisabled && (
//                     <div className="absolute top-1 right-1 bg-gray-300 rounded-full p-1">
//                       <svg className="w-3 h-3 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
//                         <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
//                       </svg>
//                     </div>
//                   )}

//                   {/* Error indicator for mobile */}
//                   {hasError && (
//                     <div className="absolute top-1 right-1 bg-red-600 rounded-full p-1">
//                       <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
//                         <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//                       </svg>
//                     </div>
//                   )}
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>

//         <div className="hidden md:block">
//           <motion.div
//             animate={{ width: isOpen ? 280 : 60 }}
//             transition={{ duration: 0.4, type: "spring" }}
//             className="relative h-screen bg-green-50 shadow-lg flex flex-col overflow-hidden"
//           >
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className={`absolute top-1/2 -translate-y-1/2 ${isOpen ? "right-1" : "right-4"} z-20 bg-blue-400 rounded-full shadow-md w-6 h-6 flex items-center justify-center text-white`}
//             >
//               {isOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
//             </button>

//             <AnimatePresence>
//               {isOpen && (
//                 <motion.div
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   exit={{ opacity: 0, x: -20 }}
//                   transition={{ duration: 0.3 }}
//                   className="relative flex flex-col pl-5 mt-10"
//                 >
//                   <div className="absolute left-[14.2px] ml-1 top-0 bottom-0 w-1 bg-gray-200">
//                     <div
//                       className="bg-green-300 w-1 transition-all duration-500"
//                       style={{
//                         height: `${(currentStep / (steps.length - 1)) * 100}%`,
//                       }}
//                     />
//                   </div>

//                   {steps.map((step, i) => {
//                     const { state, isEnabled } = getStepState(i);
//                     const isActive = i === currentStep;
//                     const isCompleted = state === "completed";
//                     const isProcessing = state === "processing";
//                     const hasError = state === "error";
//                     const isDisabled = !isEnabled;

//                     return (
//                       <motion.div
//                         key={step.id}
//                         initial={{ opacity: 0, y: -10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: i * 0.05 }}
//                         className="relative flex items-start mb-8"
//                       >
//                         {/* Step circle */}
//                         <div className="absolute -translate-x-1/2">
//                           <div
//                             className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
//                               ${
//                                 hasError
//                                   ? "bg-red-500 border-red-500 text-white ring-4 ring-red-200"
//                                   : isCompleted
//                                   ? "bg-white border-green-500 text-green-500 ring-4 ring-green-200"
//                                   : isProcessing
//                                   ? "bg-yellow-300 ring-4 border-yellow-500 ring-yellow-200 text-gray-600"
//                                   : isActive
//                                   ? "bg-white border-blue-500 ring-4 ring-blue-200"
//                                   : "bg-white border-gray-300"
//                               }`}
//                           >
//                             {hasError ? (
//                               "✗"
//                             ) : isCompleted ? (
//                               "✓"
//                             ) : isProcessing ? (
//                               <motion.div
//                                 animate={{ rotate: 360 }}
//                                 transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
//                               >
//                                 ⟳
//                               </motion.div>
//                             ) : (
//                               ""
//                             )}
//                           </div>
//                         </div>

//                         <button
//                           onClick={() => handleStepClick(i)}
//                           disabled={isDisabled}
//                           className={`ml-6 p-3 rounded-lg border transition-all duration-200 w-[200px] text-left
//                             ${
//                               isDisabled
//                                 ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
//                                 : hasError
//                                 ? "bg-red-50 text-red-600 border-red-200"
//                                 : isProcessing
//                                 ? "bg-yellow-50 text-yellow-500"
//                                 : isActive
//                                 ? "bg-green-50 text-green-500 border-black font-semibold"
//                                 : isCompleted
//                                 ? "bg-green-50 text-green-600 border-green-200"
//                                 : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
//                             }`}
//                         >
//                           <h3 className="font-semibold text-sm">{step.title}</h3>
//                           {step.description && (
//                             <p className="text-[10px] opacity-80 mt-1">{step.description}</p>
//                           )}
//                           {hasError && (
//                             <p className="text-[10px] font-medium mt-1">Process Failed</p>
//                           )}
//                           {isProcessing && (
//                             <p className="text-[10px] opacity-80 mt-1">In Progress...</p>
//                           )}
//                         </button>
//                       </motion.div>
//                     );
//                   })}
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </motion.div>
//         </div>
//       </div>

//       {/* Second Row - Active Step Content */}
//       <div className={`w-full overflow-auto`}>
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={currentStep}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.3 }}
//             className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
//           >
//             {/* Error message display */}
//             {(() => {
//               const { state } = getStepState(currentStep);
//               return state === 'error' && (
//                 <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
//                   <div className="flex items-center space-x-2">
//                     <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
//                       <span className="text-white text-xs font-bold">!</span>
//                     </div>
//                     <div>
//                       <h4 className="text-red-800 font-semibold text-sm">Step Failed</h4>
//                       <p className="text-red-600 text-xs mt-1">
//                         {steps[currentStep].title} encountered an error. Please check the logs or try again.
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })()}

//             {/* Detailed content */}
//             {steps[currentStep]?.useComponent ? (
//               <div className="min-h-80">
//                 {steps[currentStep].id === 'campaign_details' && <CampaignData execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} agentStatus={agentStatus} isOpen={isOpen} />}
//                 {steps[currentStep].id === 'lead_gen' && <LeadsTable execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} agentStatus={agentStatus} isOpen={isOpen} />}
//                 {steps[currentStep].id === 'campaign_settings' && <EmailCampaignSettings execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} agentStatus={agentStatus} isOpen={isOpen}/>}
//                 {steps[currentStep].id === 'market_research' && <MarketAnalysis execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} agentStatus={agentStatus} isOpen={isOpen} />}
//                 {steps[currentStep].id === 'outreach' && <TrackTable execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} agentStatus={agentStatus} isOpen={isOpen} />}
//               </div>
//             ) : (
//               <div className="bg-gray-50 rounded-lg p-6 border border-gray-100">
//                 <p className="text-gray-700 leading-relaxed text-sm">
//                   {steps[currentStep].content}
//                 </p>
//               </div>
//             )}
//           </motion.div>
//         </AnimatePresence>
//       </div>
//     </div>
//     </div>
//   );
// };
 
// export default ProgressStepsPage;



"use client"
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import EmailCampaignSettings from "./EmailCampaignSettings";
import LeadsTable from './LeadsTable';
import { axiosPublic } from "@/app/api/constant";
import MarketAnalysis from './MarketAnalysisReport';
import TrackTable from './TrackerTable';
import CampaignData from './CampaignData';
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo } from "react";

const ProgressStepsPage = ({ execId, step }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [enabledSteps, setEnabledSteps] = useState(new Set()); 
  const [executionStatus, setExecutionStatus] = useState(null);
  const [executionSubStatus, setExecutionSubStatus] = useState(null);
  const [agentStatus, setAgentStatus] = useState(null);
  const [activeProcessStep, setActiveProcessStep] = useState(null);
  const [marketResearchSubSteps, setMarketResearchSubSteps] = useState(new Set());
  const [isOpen, setIsOpen] = useState(true);

  // Use refs to track previous values and avoid unnecessary updates
  const prevStatusRef = useRef(null);
  const prevSubStatusRef = useRef(null);
  const prevAgentStatusRef = useRef(null);

  // Market research sub-steps mapping - moved outside component or memoized
  const marketResearchSteps = useMemo(() => [
    'market_segment updated',
    'market_context updated',
    'client_org_research updated', 
    'prospect_research updated',
    'target_org_research updated'
  ], []);

  const statusToStepMap = useMemo(() => ({
    'active': 0,
    'Market Research': 1,
    'Lead Generation': 2,
    'Campaign Strategy': 3,
    'Campaign Outreach': 4,
  }), []);

  // Memoize steps to prevent recreation on every render
  const steps = useMemo(() => [
    {
      id: "campaign_details",
      title: "Campaign Details",
      description: "Display campaign overview and details",
      content: null,
      useComponent: true,
      icon: "📊",
      statusKey: "Campaign Details" 
    },
    {
      id: "market_research",
      title: "Market Research",
      description: "Analyzing market trends and identifying target opportunities",
      content: null,
      useComponent: true,
      icon: "📊",
      statusKey: "Market Research"
    },
    {
      id: "lead_gen",
      title: "Lead Generation",
      description: "Generating and qualifying potential leads",
      content: null,
      icon: "🎯",
      useComponent: true,
      statusKey: "Lead Generation"
    },
    {
      id: "campaign_settings",
      title: "Campaign Settings",
      description: "",
      content: null,
      icon: "⚙️",
      useComponent: true,
      statusKey: "Campaign Strategy"
    },
    {
      id: "outreach",
      title: "Outreach",
      description: "",
      content: null,
      icon: "⚙️",
      useComponent: true,
      statusKey: "Outreach"
    },
  ], []);

  // Initialize current step based on step prop
  useEffect(() => {
    const stepIndex = statusToStepMap[step] || 0;
    setCurrentStep(stepIndex);
  }, [step, statusToStepMap]);

  // Memoize the updateEnabledSteps function to prevent recreation
  const updateEnabledSteps = useCallback((status, subStatus) => {
    const currentStatusIndex = statusToStepMap[status];
   
    if (currentStatusIndex !== undefined) {
      // Special case: Campaign cancelled or closed - all steps are completed
      if (status === 'Campaign Cancelled' || status === 'Campaign Closed') {
        setEnabledSteps(new Set([0, 1, 2, 3, 4]));
        setActiveProcessStep(null);
        setMarketResearchSubSteps(new Set());
        return;
      }

      // Handle Market Research status
      if (status === 'Market Research') {
        if (subStatus === 'Completed') {
          // Market Research is completed - enable Lead Generation step (step 2)
          setEnabledSteps(new Set([0, 1, 2]));
          setActiveProcessStep(null);
          setMarketResearchSubSteps(new Set());
        } else if (subStatus === 'Failed' || subStatus === 'Error' || subStatus === null) {
          setEnabledSteps(new Set([0, 1]));
          setActiveProcessStep(1); // Set active step for error display
        } else {
          setEnabledSteps(new Set([0, 1]));
        }
        
        if (subStatus === 'Failed' || subStatus === 'Error') {
          // Market Research failed - ensure step 1 is marked as error
          setActiveProcessStep(1);
          setMarketResearchSubSteps(new Set());
        } else if (marketResearchSteps.includes(subStatus)) {
          // Market Research sub-step completed
          setMarketResearchSubSteps(prev => {
            const newSubSteps = new Set(prev);
            newSubSteps.add(subStatus);
            return newSubSteps;
          });
          setActiveProcessStep(1);
        } else if (subStatus === 'In Progress') {
          // Market Research in progress
          setActiveProcessStep(1);
        }
      }
      // Handle other statuses
      else {
        // Enable all steps up to current status
        const newEnabledSteps = new Set();
        for (let i = 0; i <= currentStatusIndex; i++) {
          newEnabledSteps.add(i);
        }
        setEnabledSteps(newEnabledSteps);

        // Clear market research sub-steps when moving beyond market research
        setMarketResearchSubSteps(new Set());

        if (subStatus === 'Completed') {
          // Current step is completed, no active processing step
          setActiveProcessStep(null);
        } else if (subStatus === 'In Progress') {
          // Current step is in progress
          setActiveProcessStep(currentStatusIndex);
        } else if (subStatus === 'Error' || subStatus === 'Failed') {
          // Current step has error
          setActiveProcessStep(currentStatusIndex);
        }
      }
    }
  }, [statusToStepMap, marketResearchSteps]);

  // Optimized API polling with proper cleanup and change detection
  useEffect(() => {
    if (!execId) return;

    let intervalId;

    const fetchStatus = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axiosPublic.get(`project/execution-status/${execId}`,{
      headers: {
        Authorization: `Bearer ${token}`, // attach token
      },
    });
        console.log(res.data);
        
        const newStatus = res.data.status;
        const newSubStatus = res.data.sub_status;
        const newAgentStatus = res.data.agent_status;

        // Only update state if values actually changed
        const statusChanged = prevStatusRef.current !== newStatus;
        const subStatusChanged = prevSubStatusRef.current !== newSubStatus;
        const agentStatusChanged = prevAgentStatusRef.current !== newAgentStatus;

        if (statusChanged) {
          setExecutionStatus(newStatus);
          prevStatusRef.current = newStatus;
        }

        if (subStatusChanged) {
          setExecutionSubStatus(newSubStatus);
          prevSubStatusRef.current = newSubStatus;
        }

        if (agentStatusChanged) {
          setAgentStatus(newAgentStatus);
          prevAgentStatusRef.current = newAgentStatus;
        }

        // Only update enabled steps if status or subStatus actually changed
        if (statusChanged || subStatusChanged) {
          updateEnabledSteps(newStatus, newSubStatus);
        }

        // Stop polling only when outreach completed/cancelled
        if (
          newStatus === "Campaign Outreach" &&
          (newSubStatus === "Completed" || newSubStatus === "Cancelled")
        ) {
          clearInterval(intervalId);
        }
      } catch (error) {
        console.error('Error fetching execution status:', error);
      }
    };

    fetchStatus();
    intervalId = setInterval(fetchStatus, 5000);

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [execId, updateEnabledSteps]); // Removed executionStatus and executionSubStatus from deps

  // Memoize step click handler
  const handleStepClick = useCallback((stepIndex) => {
    if (enabledSteps.has(stepIndex)) {
      setCurrentStep(stepIndex);
    }
  }, [enabledSteps]);

  // Memoize getStepState function to prevent recreation
  const getStepState = useCallback((stepIndex) => {
    const isEnabled = enabledSteps.has(stepIndex);
    const currentStatusIndex = statusToStepMap[executionStatus];
    
    // Special case: Campaign cancelled or closed - all steps completed
    if (executionStatus === 'Campaign Outreach' && (executionSubStatus === 'Completed' || executionSubStatus === 'Cancelled')) {
      return { state: 'completed', isEnabled: true };
    }
    
    // Check for error states first (before other logic)
    if (currentStatusIndex === stepIndex && (executionSubStatus === 'Failed' || executionSubStatus === 'Error')) {
      return { state: 'error', isEnabled: true };
    }
    
    // Special handling for market research (step 1)
    if (stepIndex === 1) {
      if (executionStatus === 'Market Research') {
        if (executionSubStatus === 'Failed' || executionSubStatus === 'Error') {
          return { state: 'error', isEnabled: true };
        } else if (executionSubStatus === 'Completed') {
          return { state: 'completed', isEnabled: true };
        } else if (marketResearchSubSteps.size > 0 || executionSubStatus === 'In Progress') {
          return { state: 'processing', isEnabled: true };
        }
      } else if (currentStatusIndex > 1) {
        // We're past market research, so it's completed
        return { state: 'completed', isEnabled: true };
      }
    }

    if (stepIndex === 2) {
      if (executionStatus === 'Market Research') {
        if (executionSubStatus === 'Completed') {
          return { state: 'processing', isEnabled: true };
        } 
      } else if (executionStatus === 'Lead Generation') {
        if (executionSubStatus === 'Failed' || executionSubStatus === 'Error') {
          return { state: 'error', isEnabled: true };
        } else if (executionSubStatus === 'Completed') {
          return { state: 'completed', isEnabled: true };
        } else if (executionSubStatus === 'In Progress') {
          return { state: 'processing', isEnabled: true };
        }
      }
    }
    
    // Handle other steps
    if (stepIndex < currentStatusIndex) {
      // Steps before current status are completed
      return { state: 'completed', isEnabled: true };
    } else if (stepIndex === currentStatusIndex) {
      // Current step based on sub_status
      if (executionSubStatus === 'Failed' || executionSubStatus === 'Error') {
        return { state: 'error', isEnabled: true };
      } else if (executionSubStatus === 'Completed') {
        return { state: 'completed', isEnabled: true };
      } else if (executionSubStatus === 'In Progress') {
        return { state: 'processing', isEnabled: true };
      } else {
        return { state: 'enabled', isEnabled: true };
      }
    } else {
      // Future steps are disabled
      return { state: 'disabled', isEnabled: false };
    }
    
    return { state: isEnabled ? 'enabled' : 'disabled', isEnabled };
  }, [enabledSteps, statusToStepMap, executionStatus, executionSubStatus, marketResearchSubSteps]);

  // Memoize the current step component to prevent unnecessary re-renders
  const currentStepComponent = useMemo(() => {
    const stepId = steps[currentStep]?.id;
    
    switch (stepId) {
      case 'campaign_details':
        return <CampaignData execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} agentStatus={agentStatus} isOpen={isOpen} />;
      case 'lead_gen':
        return <LeadsTable execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} agentStatus={agentStatus} isOpen={isOpen} />;
      case 'campaign_settings':
        return <EmailCampaignSettings execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} agentStatus={agentStatus} isOpen={isOpen} />;
      case 'market_research':
        return <MarketAnalysis execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} agentStatus={agentStatus} isOpen={isOpen} />;
      case 'outreach':
        return <TrackTable execId={execId} curStatus={executionStatus} subStatus={executionSubStatus} agentStatus={agentStatus} isOpen={isOpen} />;
      default:
        return null;
    }
  }, [currentStep, execId, executionStatus, executionSubStatus, agentStatus, isOpen, steps]);

  return (
    <div className="min-h-screen min-w-full bg-white p-4">
      <div className="w-full mx-auto overflow-hidden flex flex-col md:flex-row gap-5">
        <div className="mb-1">
          <div className="md:hidden">
            <div className="grid grid-cols-2 gap-3">
              {steps.map((step, i) => {
                const { state, isEnabled } = getStepState(i);
                const isActive = i === currentStep;
                const isCompleted = state === 'completed';
                const isProcessing = state === 'processing';
                const hasError = state === 'error';
                const isDisabled = !isEnabled;
               
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="relative"
                  >
                    <button
                      onClick={() => handleStepClick(i)}
                      disabled={isDisabled}
                      className={`w-full text-center p-3 rounded-lg border transition-all duration-200 group ${
                        isDisabled
                          ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-60'
                          : hasError
                            ? 'bg-red-500 text-white border-red-500 shadow-md cursor-pointer'
                            : isProcessing
                              ? 'bg-yellow-500 text-white border-yellow-500 shadow-md cursor-pointer animate-pulse'
                              : isActive
                                ? 'bg-green-500 text-white border-2 border-black shadow-md cursor-pointer'
                                : isCompleted
                                  ? 'bg-green-500 text-white border-green-500 shadow-sm cursor-pointer'
                                  : 'bg-white text-gray-600 border-gray-100 hover:border-gray-200 hover:shadow-sm cursor-pointer'
                      }`}
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                          isDisabled
                            ? 'bg-gray-200 text-gray-400'
                            : hasError
                              ? 'bg-white text-red-500'
                              : isProcessing
                                ? 'bg-white text-yellow-500'
                                : isActive
                                  ? 'bg-white text-blue-600'
                                  : isCompleted
                                    ? 'bg-white text-green-500'
                                    : 'bg-gray-100 text-gray-500'
                        }`}>
                          {hasError ? (
                            '✗'
                          ) : isProcessing ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            >
                              ⟳
                            </motion.div>
                          ) : isCompleted ? (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                            >
                              ✓
                            </motion.span>
                          ) : (
                            <span>{i + 1}</span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-xs leading-tight">
                            {step.title}
                          </h3>
                          {isProcessing && (
                            <p className="text-xs opacity-90 mt-1">In Progress...</p>
                          )}
                          {hasError && (
                            <p className="text-xs opacity-90 mt-1 font-medium">Failed</p>
                          )}
                        </div>
                      </div>

                      {i === 1 && marketResearchSubSteps.size > 0 && !hasError && (
                        <div className="flex justify-center space-x-1 mt-2">
                          {marketResearchSteps.map((subStep, subIndex) => (
                            <div
                              key={subStep}
                              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                marketResearchSubSteps.has(subStep)
                                  ? 'bg-white'
                                  : 'bg-yellow-300 opacity-50'
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </button>
                   
                    {isDisabled && (
                      <div className="absolute top-1 right-1 bg-gray-300 rounded-full p-1">
                        <svg className="w-3 h-3 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}

                    {/* Error indicator for mobile */}
                    {hasError && (
                      <div className="absolute top-1 right-1 bg-red-600 rounded-full p-1">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="hidden md:block">
            <motion.div
              animate={{ width: isOpen ? 280 : 60 }}
              transition={{ duration: 0.4, type: "spring" }}
              className="relative h-screen bg-green-50 shadow-lg flex flex-col overflow-hidden"
            >
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`absolute top-1/2 -translate-y-1/2 ${isOpen ? "right-1" : "right-4"} z-20 bg-blue-400 rounded-full shadow-md w-6 h-6 flex items-center justify-center text-white`}
              >
                {isOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="relative flex flex-col pl-5 mt-10"
                  >
                    <div className="absolute left-[14.2px] ml-1 top-0 bottom-0 w-1 bg-gray-200">
                      <div
                        className="bg-green-300 w-1 transition-all duration-500"
                        style={{
                          height: `${(currentStep / (steps.length - 1)) * 100}%`,
                        }}
                      />
                    </div>

                    {steps.map((step, i) => {
                      const { state, isEnabled } = getStepState(i);
                      const isActive = i === currentStep;
                      const isCompleted = state === "completed";
                      const isProcessing = state === "processing";
                      const hasError = state === "error";
                      const isDisabled = !isEnabled;

                      return (
                        <motion.div
                          key={step.id}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="relative flex items-start mb-8"
                        >
                          {/* Step circle */}
                          <div className="absolute -translate-x-1/2">
                            <div
                              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
                                ${
                                  hasError
                                    ? "bg-red-500 border-red-500 text-white ring-4 ring-red-200"
                                    : isCompleted
                                    ? "bg-white border-green-500 text-green-500 ring-4 ring-green-200"
                                    : isProcessing
                                    ? "bg-yellow-300 ring-4 border-yellow-500 ring-yellow-200 text-gray-600"
                                    : isActive
                                    ? "bg-white border-blue-500 ring-4 ring-blue-200"
                                    : "bg-white border-gray-300"
                                }`}
                            >
                              {hasError ? (
                                "✗"
                              ) : isCompleted ? (
                                "✓"
                              ) : isProcessing ? (
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                >
                                  ⟳
                                </motion.div>
                              ) : (
                                ""
                              )}
                            </div>
                          </div>

                          <button
                            onClick={() => handleStepClick(i)}
                            disabled={isDisabled}
                            className={`ml-6 p-3 rounded-lg border transition-all duration-200 w-[200px] text-left
                              ${
                                isDisabled
                                  ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                                  : hasError
                                  ? "bg-red-50 text-red-600 border-red-200"
                                  : isProcessing
                                  ? "bg-yellow-50 text-yellow-500"
                                  : isActive
                                  ? "bg-green-50 text-green-500 border-black font-semibold"
                                  : isCompleted
                                  ? "bg-green-50 text-green-600 border-green-200"
                                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                              }`}
                          >
                            <h3 className="font-semibold text-sm">{step.title}</h3>
                            {step.description && (
                              <p className="text-[10px] opacity-80 mt-1">{step.description}</p>
                            )}
                            {hasError && (
                              <p className="text-[10px] font-medium mt-1">Process Failed</p>
                            )}
                            {isProcessing && (
                              <p className="text-[10px] opacity-80 mt-1">In Progress...</p>
                            )}
                          </button>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* Second Row - Active Step Content */}
        <div className="w-full overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
            >
              {/* Error message display */}
              {(() => {
                const { state } = getStepState(currentStep);
                return state === 'error' && (
                  <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">!</span>
                      </div>
                      <div>
                        <h4 className="text-red-800 font-semibold text-sm">Step Failed</h4>
                        <p className="text-red-600 text-xs mt-1">
                          {steps[currentStep].title} encountered an error. Please check the logs or try again.
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Detailed content */}
              {steps[currentStep]?.useComponent ? (
                <div className="min-h-80">
                  {currentStepComponent}
                </div>
              ) : (
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-100">
                  <p className="text-gray-700 leading-relaxed text-sm">
                    {steps[currentStep].content}
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ProgressStepsPage;