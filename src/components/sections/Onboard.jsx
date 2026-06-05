// "use client";
// import React, { useState, useEffect } from "react";
// import {
//   Building2,
//   Target,
//   Brain,
//   ArrowRight,
//   ArrowLeft,
//   X,
//   Check,
//   Sparkles,
//   HelpCircle,
//   Plus,
//   Calendar,
//   Globe,
//   Users,
//   Cpu,
//   Zap,
//   TrendingUp,
//   Shield,
//   Settings,
//   ChevronRight,
//   Eye,
//   Edit
// } from "lucide-react";
// import CompanyForm from "../../components/forms/CompanyForm";
// import ProductServices from "../forms/ProductService";
// import CompetitiveContextForm from "../forms/Competetive";
// import Complaince from '../forms/Complaince';
// import ExistingLeads from '../forms/UploadExistingLeads';
// import { useOnboarding } from "@/app/context/onboardingContext";
// import { toast } from "react-toastify";
// import { axiosPublic } from "@/app/api/constant";

// const AILoadingOverlay = ({ isVisible }) => {
//   const [dots, setDots] = useState('');

//   useEffect(() => {
//     if (isVisible) {
//       const interval = setInterval(() => {
//         setDots(prev => prev.length >= 3 ? '' : prev + '.');
//       }, 500);
//       return () => clearInterval(interval);
//     }
//   }, [isVisible]);

//   if (!isVisible) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm">
//       <div className="bg-white rounded-xl p-8 shadow-2xl border border-gray-100 max-w-md mx-4">
//         <div className="text-center">
//           <div className="relative mb-6">
//             <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center relative overflow-hidden"
//                  style={{ background: 'linear-gradient(135deg, #0056D2 0%, #003A94 100%)' }}>
//               <Brain className="w-8 h-8 text-white animate-pulse" />
//               <div className="absolute inset-0 bg-white opacity-20 animate-ping rounded-full"></div>
//             </div>
//             <div className="flex justify-center space-x-1 mt-4">
//               <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: '#0056D2' }}></div>
//               <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: '#0056D2', animationDelay: '0.1s' }}></div>
//               <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: '#0056D2', animationDelay: '0.2s' }}></div>
//             </div>
//           </div>
//           <h3 className="text-xs font-bold text-black mb-2">Setting Up Your Organization</h3>
//           <p className="text-xs text-gray-600 mb-4">Configuring your sales environment{dots}</p>
//           <div className="w-full bg-gray-100 rounded-full h-1 mb-4 overflow-hidden">
//             <div className="h-full rounded-full animate-pulse" style={{ backgroundColor: '#0056D2' }}></div>
//           </div>
//           <div className="space-y-2 text-xs text-gray-500">
//             <div className="flex items-center justify-center space-x-2">
//               <div className="w-1 h-1 rounded-full animate-bounce" style={{ backgroundColor: '#0056D2' }}></div>
//               <span>Processing organization data</span>
//             </div>
//             <div className="flex items-center justify-center space-x-2">
//               <div className="w-1 h-1 rounded-full animate-bounce" style={{ backgroundColor: '#0056D2', animationDelay: '0.1s' }}></div>
//               <span>Configuring AI sales settings</span>
//             </div>
//             <div className="flex items-center justify-center space-x-2">
//               <div className="w-1 h-1 rounded-full animate-bounce" style={{ backgroundColor: '#0056D2', animationDelay: '0.2s' }}></div>
//               <span>Finalizing setup</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default function OrganizationDashboard() {
//   const [showAddForm, setShowAddForm] = useState(false);
//   const [currentStep, setCurrentStep] = useState(1);
//   const [isLoading, setLoading] = useState(false);
//   const [isCompletionLoading, setIsCompletionLoading] = useState(false);
//   const [organizations, setOrganizations] = useState([]);
//   const { formData, completeOnboarding, resetOnboarding,updateMultipleFields,uploadedFile  } = useOnboarding();
//   const[isOrganizationUpdate,setIsOrganizationUpdate] = useState(false);
//   const[orgUpdateId,setOrgUpdateId] = useState(null);

//   async function getOrganizationDetails(){
//     await axiosPublic.get("onboarding/get-organizations",
//       {headers: {Authorization : `Bearer ${localStorage.getItem("token")}`}})
//       .then(res => setOrganizations(res.data.organizations))
//       .catch(err => console.log(err));
//   }

//   useEffect(() => {
//    getOrganizationDetails();
//   }, []);


//   async function getOrg(id){

//     await axiosPublic.get(`/onboarding/get-org-data/${id}`,{headers:{Authorization : `Bearer ${localStorage.getItem('token')}`}})
//     .then(res =>{
//       updateMultipleFields({
//         organizationData : res.data.organization,
//         productServicesData:res.data.productServices,
//         competitiveContextData : res.data.competitiveContexts,
//       complianceSettingsData : res.data.complianceSettings,});
//       setShowAddForm(true);
//       setIsOrganizationUpdate(true);
//       setOrgUpdateId(id);
//     })
//     .catch(err =>{
//       console.error(err);
//       toast.error("Error fetching organization data");
//     })

//   }

//   const steps = [
//     {number: 1, title: "Organization Setup", subtitle: "Basic company information", icon: Building2, active: currentStep === 1, completed: currentStep > 1},
//     {number: 2, title: "Upload Existing Leads", subtitle: "Leads", icon: Target, active: currentStep === 2, completed: currentStep > 2},
//     {number: 3, title: "Product Portfolio", subtitle: "Services & offerings", icon: Target, active: currentStep === 3, completed: currentStep > 3},
//     {number: 4, title: "Market Intelligence", subtitle: "Competitive landscape", icon: TrendingUp, active: currentStep === 4, completed: currentStep > 4},
//     {number: 5, title: "Compliance Framework", subtitle: "Security & regulations", icon: Shield, active: currentStep === 5, completed: currentStep > 5}
//   ];

//   const [formErrors, setFormErrors] = useState({});

//    const validateStep1 = () => {
//     const errors = {};
//     const data = formData.organizationData || {};
//     if (!data.company_name?.trim()) { errors.company_name = 'Company name is required'; }
//     setFormErrors(errors);
//     return Object.keys(errors).length === 0;
//   };

//   const handleNext = async () => {
//     if (currentStep === 1 && !validateStep1()) return;
//     setLoading(true);
//     await new Promise((resolve) => setTimeout(resolve, 800));
//     setLoading(false);
//     setCurrentStep(currentStep + 1);
//   };

//   const handlePrev = () => {
//     if (currentStep > 1) { setCurrentStep(currentStep - 1); }
//   };

//   // const handleComplete = async () => {
//   //   setIsCompletionLoading(true);
//   //   try {
//   //     const res = await axiosPublic.post('/onboarding/create-onboarding-data', formData, {
//   //       headers: {Authorization: `Bearer ${localStorage.getItem('token')}`}});
//   //     toast.success("Onboarding completed!");
//   //     completeOnboarding(); 
//   //     resetOnboarding();     
//   //     setCurrentStep(1);  
//   //     getOrganizationDetails();  
//   //     setShowAddForm(false);
//   //   } catch (error) {
//   //     toast.error("Error submitting onboarding data");
//   //     console.error("Full error:", error);
//   //   } finally {
//   //     setIsCompletionLoading(false);
//   //   }
//   // };

//   const handleComplete = async () => {
//   setIsCompletionLoading(true);
//   try {
//     // Step 1: Create onboarding data
//     const res = await axiosPublic.post(
//       "/onboarding/create-onboarding-data",
//       formData,
//       {
//         headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
//       }
//     );

//     toast.success("Onboarding completed!");

//     // Step 2: Try file upload if file exists (ignore errors)
//     if (uploadedFile && uploadedFile.file) {
//       const fileFormData = new FormData();
//       fileFormData.append("file", uploadedFile.file);
//       fileFormData.append("client_id", res.data.org_id);

//       axiosPublic
//         .post("project/orgLeadUpload/excel", fileFormData, {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//             "Content-Type": "multipart/form-data",
//           },
//         })
//         .then((fileUploadRes) => {
//           toast.success("File uploaded successfully!");
//           console.log("File upload response:", fileUploadRes.data);
//         })
//         .catch((fileError) => {
//           console.error("File upload error:", fileError);
//           toast.error("File upload failed (continuing)");
//           updateFileStatus("error", "Failed to upload file to server");
//         });
//     }

//     // Step 3: Start project (always runs regardless of file upload)
//     const products = [];
//     const product_des = [];

//     formData.productServicesData.forEach((prod) => {
//       products.push(prod.product_name || "");
//       product_des.push(prod.product_services_description || "");
//     });

//     const jsonData = {
//       org_id: res.data.org_id,
//       onboardPhase: true,
//       client_org_name: formData.organizationData.company_name,
//       client_org_description: formData.organizationData.company_bio || "",
//       products,
//       products_description: product_des,
//     };

//      axiosPublic.post("project/start-project", jsonData);

//     // Step 4: Finalize onboarding UI updates
//     completeOnboarding();
//     resetOnboarding();
//     setCurrentStep(1);
//     getOrganizationDetails();
//     setShowAddForm(false);

//   } catch (error) {
//     toast.error("Error submitting onboarding data");
//     console.error("Full error:", error);
//   } finally {
//     setIsCompletionLoading(false);
//   }
// };


//    const handleUpdate = async () => {
//     setIsCompletionLoading(true);
//     try {
//       await axiosPublic.post(`/onboarding/update-org-data/${orgUpdateId}`, formData, {
//         headers: {Authorization: `Bearer ${localStorage.getItem('token')}`}});
//       toast.success("Onboarding completed!");

//        if (uploadedFile && uploadedFile.file) {
//       try {
//         // Create FormData for file upload
//         const fileFormData = new FormData();
//         fileFormData.append('file', uploadedFile.file);
//         fileFormData.append('client_id', res.data.org_id); // Assuming org_id comes from response

//         // Second API call - upload file
//         const fileUploadRes = await axiosPublic.post('project/orgLeadUpload/excel', fileFormData, {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem('token')}`,
//             'Content-Type': 'multipart/form-data'
//           }
//         });

//         toast.success("File uploaded successfully!");
//         console.log("File upload response:", fileUploadRes.data);

//       } catch (fileError) {
//         console.error("File upload error:", fileError);
//         toast.error("Onboarding completed but file upload failed");
//         // You might want to update file status to error here
//         updateFileStatus('error', 'Failed to upload file to server');
//       }
//     }
//     let products = [];
//     let product_des  = [];

//     formData.productServicesData.forEach(prod => {
//       products.push(prod.product_name || "");
//       product_des.push(prod.product_services_description || "");
//     });

//     const jsonData = {
//       "org_id": res.data.org_id,
//       "onboardPhase": true,
//       "client_org_name": formData.organizationData.company_name,
//       "client_org_description": formData.organizationData.company_bio || "",
//       "products"  :products,
//       "products_description":product_des
//     }
//     axiosPublic.post('project/start-project',jsonData)
//       completeOnboarding(); 
//       resetOnboarding();     
//       setCurrentStep(1);  
//       getOrganizationDetails();  
//       setShowAddForm(false);
//     } catch (error) {
//       toast.error("Error submitting onboarding data");
//       console.error("Full error:", error);
//     } finally {
//       setIsCompletionLoading(false);
//       setIsOrganizationUpdate(false);
//       setOrgUpdateId(null);
//     }
//   };

//   const handleBackToDashboard = () => {
//     setShowAddForm(false);
//     setCurrentStep(1);
//     setIsOrganizationUpdate(false);
//     setOrgUpdateId(null);
//     resetOnboarding();
//   };

//   const renderStepContent = () => {
//     switch (currentStep) {
//       case 1:
//         return (
//           <div className="bg-white p-6 sm:p-8">
//             <div className="mb-6">
//               <h2 className="text-xs font-bold text-black mb-1">ORGANIZATION SETUP</h2>
//               <p className="text-xs text-gray-600">Configure your organization's basic information and settings</p>
//             </div>
//             <CompanyForm errors={formErrors}/>
//           </div>
//         );
//         case 2:
//         return (
//           <div className="bg-white p-6 sm:p-8">
//             <div className="mb-6">
//               <h2 className="text-xs font-bold text-black mb-1">UPLOAD EXISTING LEADS</h2>
//               <p className="text-xs text-gray-600">Upload your existing leads from an Excel file (.xlsx, .xls) or CSV file. Make sure your file includes columns like Name, Email, Company, Phone, etc.</p>
//             </div>
//             <ExistingLeads />
//           </div>
//         );
//       case 3:
//         return (
//           <div className="bg-white p-6 sm:p-8">
//             <div className="mb-6">
//               <h2 className="text-xs font-bold text-black mb-1">PRODUCT PORTFOLIO</h2>
//               <p className="text-xs text-gray-600">Define your products and services for targeted sales strategies</p>
//             </div>
//             <ProductServices />
//           </div>
//         );
//       case 4:
//         return (
//           <div className="bg-white p-6 sm:p-8">
//             <div className="mb-6">
//               <h2 className="text-xs font-bold text-black mb-1">MARKET INTELLIGENCE</h2>
//               <p className="text-xs text-gray-600">Analyze competitive landscape and market positioning</p>
//             </div>
//             <CompetitiveContextForm />
//           </div>
//         );
//       case 5:
//         return (
//           <div className="bg-white p-6 sm:p-8">
//             <div className="mb-6">
//               <h2 className="text-xs font-bold text-black mb-1">COMPLIANCE FRAMEWORK</h2>
//               <p className="text-xs text-gray-600">Set up security protocols and regulatory compliance</p>
//             </div>
//             <Complaince />
//           </div>
//         );
//       default:
//         return null;
//     }
//   };

// const OrganizationCard = ({ org }) => (
//   <div className="group bg-white rounded-lg border border-gray-200 hover:border-blue-200 hover:shadow-md p-5 transition-all duration-300 hover:-translate-y-1">

//     {/* Top Row: Logo + Company Name + Actions */}
//     <div className="flex items-center justify-between mb-4">
//       <div className="flex items-center space-x-3">
//         <div
//           className="w-7 h-7 rounded-lg flex items-center justify-center border border-blue-100"
//           style={{ backgroundColor: '#f0f7ff' }}
//         >
//           <Building2 className="w-3 h-3" style={{ color: '#0056D2' }} />
//         </div>
//         <h3 className="text-xs  text-black">{org.company_name}</h3>
//       </div>

//       {/* Action Buttons on Right End */}
//       <div className="flex items-center space-x-2">
//         {/* <div className="relative group/tooltip">
//           <button className="p-1 rounded-lg border border-gray-200 text-gray-600 hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200" onClick={()=>{getOrg(org.org_id)}}>
//             <Eye className="w-3 h-3" />
//           </button>
//           <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap">
//             View Details
//           </div>
//         </div> */}

//         <div className="relative group/tooltip">
//           <button className="p-1 rounded-lg border border-gray-200 text-gray-600 hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200" onClick={()=>{getOrg(org.org_id)}}>
//             <Edit className="w-3 h-3" />
//           </button>
//           <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap">
//             Edit Organization
//           </div>
//         </div>
//       </div>
//     </div>

//     {/* Status & Performance */}
//     <div className="space-y-1 mb-1">
//       <div className="flex items-center justify-between py-1">
//         <span className="text-xs text-gray-600">Status</span>
//         <div className="flex items-center space-x-1">
//           <div className="w-2 h-2 rounded-full bg-green-500"></div>
//           <span className="text-xs font-medium text-gray-900">Live</span>
//         </div>
//       </div>

//       <div className="flex items-center justify-between py-1">
//         <span className="text-xs text-gray-600">Performance</span>
//         <div className="flex items-center space-x-1">
//           <TrendingUp className="w-3 h-3 text-green-500" />
//           <span className="text-xs font-medium text-gray-900">Growing</span>
//         </div>
//       </div>
//     </div>


//   </div>
// );



//   const EmptyState = () => (
//     <div className="text-center py-12">
//       <div className="w-16 h-16 mx-auto rounded-xl flex items-center justify-center mb-4 border-2 border-dashed border-gray-200">
//         <Building2 className="w-8 h-8 text-gray-400" />
//       </div>
//       <h3 className="text-sm font-bold text-black mb-2">No Organizations Configured</h3>
//       <p className="text-xs text-gray-600 mb-6 max-w-sm mx-auto leading-relaxed">
//         Start building your sales pipeline by setting up your first organization. Configure products, competitive intel, and compliance settings.
//       </p>
//       <button
//         onClick={() => setShowAddForm(true)}
//         className="inline-flex items-center text-xs px-6 py-3 text-white rounded-lg font-medium transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5"
//         style={{ backgroundColor: '#0056D2' }}
//       >
//         <Plus className="w-4 h-4 mr-2" />
//         Create Organization
//       </button>
//     </div>
//   );

//  if (showAddForm) {
//     return (
//       <div className="min-h-screen bg-gray-50 overflow-hidden relative">
//         {/* AI Loading Overlay */}
//         <AILoadingOverlay isVisible={isCompletionLoading} />

//         {/* Header for form */}
//         <div className="bg-white border-b border-gray-200">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center space-x-3">
//                 <button
//                   onClick={handleBackToDashboard}
//                   className="p-2 hover:bg-gray-100 rounded-lg transition-colors mr-2"
//                   disabled={isCompletionLoading}
//                 >
//                   <ArrowLeft className="w-5 h-5 text-gray-600" />
//                 </button>
//                 <Brain className="w-8 h-8 text-blue-500" />
//                 <span className="text-xl font-bold text-gray-900">
//                   {isOrganizationUpdate ? "Update" : "Create"} Organization
//                 </span>
//               </div>
//               <button 
//                 onClick={handleBackToDashboard}
//                 className="text-gray-500 cursor-pointer hover:text-gray-700 transition-colors duration-300 p-2 rounded-lg hover:bg-gray-100"
//                 disabled={isCompletionLoading}
//               >
//                 <X className="w-6 h-6" />
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="flex justify-center items-start overflow-hidden">
//           {/* Sidebar */}
//           <div className="hidden lg:block w-72 bg-white p-6 border-r border-gray-200 min-h-screen">
//             <div className="space-y-16">
//               {steps.map((step, index) => (
//                 <div key={index} className="relative">
//                   <div
//                     className={`flex items-center space-x-4 p-2 rounded-2xl transition-all duration-300 ${
//                       step.completed
//                         ? "bg-green-50 border border-green-200"
//                         : step.active
//                         ? "bg-blue-50 border border-blue-200"
//                         : "bg-gray-50 border border-gray-200"
//                     }`}
//                   >
//                     <div className="relative">
//                       {index < steps.length - 1 && (
//                         <div
//                           className={`absolute top-full left-1/2 transform -translate-x-1/2 w-px h-32 z-0 transition-colors duration-300 ${
//                             step.completed ? "bg-green-300" : "bg-gray-200"
//                           }`}
//                         />
//                       )}

//                       <div
//                         className={`relative z-10 w-12 h-12 rounded-xl flex items-center justify-center font-semibold transition-all duration-300 ${
//                           step.completed
//                             ? "bg-green-500 text-white"
//                             : step.active
//                             ? "bg-blue-500 text-white"
//                             : "bg-gray-200 text-gray-600"
//                         }`}
//                       >
//                         {step.completed ? (
//                           <Check className="w-6 h-6" />
//                         ) : (
//                           <span className="text-sm">{step.number}</span>
//                         )}
//                       </div>
//                     </div>

//                     <div className="flex-1">
//                       <div
//                         className={`text-xs transition-colors duration-300 ${
//                           step.completed || step.active
//                             ? "text-gray-900"
//                             : "text-gray-500"
//                         }`}
//                       >
//                         STEP {step.number}: {step.title}
//                       </div>
//                       <div
//                         className={`text-xs transition-colors duration-300 ${
//                           step.completed || step.active
//                             ? "text-gray-600"
//                             : "text-gray-400"
//                         }`}
//                       >
//                         {step.subtitle}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Mobile steps indicator */}
//           <div className="lg:hidden w-full bg-white border-b border-gray-200 p-4">
//             <div className="flex items-center justify-between text-sm">
//               <span className="text-gray-600">Step {currentStep} of {steps.length}</span>
//               <span className="font-medium">{steps[currentStep - 1]?.title}</span>
//             </div>
//             <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
//               <div 
//                 className="bg-blue-500 h-2 rounded-full transition-all duration-300"
//                 style={{ width: `${(currentStep / steps.length) * 100}%` }}
//               ></div>
//             </div>
//           </div>

//           {/* Form content */}
//           <div className="flex-1 lg:max-w-3xl">
//             {renderStepContent()}

//             <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 sm:px-8">
//               <button
//                 onClick={handlePrev}
//                 disabled={currentStep === 1 || isCompletionLoading}
//                 className="w-full sm:w-auto flex items-center justify-center text-xs space-x-2 px-6 py-3 border border-gray-300 hover:border-gray-400 text-gray-700 hover:text-gray-900 rounded-xl font-semibold transition-all duration-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 <ArrowLeft className="w-5 h-5" />
//                 <span>Previous</span>
//               </button>

//               <button
//                 onClick={currentStep === 5 ?  isOrganizationUpdate ? handleUpdate : handleComplete : handleNext}
//                 disabled={isLoading || isCompletionLoading}
//                 className="w-full sm:w-auto flex items-center justify-center text-xs space-x-2 px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
//               >
//                 {isLoading ? (
//                   <>
//                     <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                     <span>Processing...</span>
//                   </>
//                 ) : currentStep === 5 ? (
//                   <>
//                     <span>{isOrganizationUpdate ?"Update":"Submit"}</span>
//                     <Sparkles className="w-5 h-5" />
//                   </>
//                 ) : (
//                   <>
//                     <span>Next</span>
//                     <ArrowRight className="w-5 h-5" />
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="bg-white border-b-2 border-gray-200 sticky top-0 z-40">
//         <div className="max-w-7xl mx-auto px-4 py-4">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//             <div className="flex items-center space-x-3">
//               <div className="w-10 h-10 rounded-lg flex items-center justify-center border-2 border-blue-100"
//                    style={{ backgroundColor: '#f0f7ff' }}>
//                 <Building2 className="w-5 h-5" style={{ color: '#0056D2' }} />
//               </div>
//               <div>
//                 <h1 className="text-sm font-bold text-black">
//                    ORGANIZATIONS DASHBORAD
//                 </h1>
//                 <p className="text-xs text-gray-600">
//                   Manage and track your projects by organization
//                 </p>
//               </div>
//             </div>
//             <div className="flex items-center space-x-4">
//               <div className="hidden sm:flex items-center space-x-4 text-xs">
//                 <div className="flex items-center space-x-2 px-3 py-2 bg-blue-50 rounded-lg border border-blue-100">
//                   <Users className="w-4 h-4" style={{ color: '#0056D2' }} />
//                   <span className="font-medium text-gray-700">{organizations.length} Active Organizations</span>
//                 </div>
//                 <div className="flex items-center space-x-2 px-3 py-2 bg-green-50 rounded-lg border border-green-100">
//                   <TrendingUp className="w-4 h-4 text-green-600" />
//                   <span className="font-medium text-gray-700">Performance Tracking</span>
//                 </div>
//               </div>
//               <button
//                 onClick={() => setShowAddForm(true)}
//                 className="inline-flex items-center justify-center px-5 py-2 text-xs text-white rounded-lg font-medium transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5 border border-transparent"
//                 style={{ backgroundColor: '#0056D2' }}
//               >
//                 <Plus className="w-4 h-4 mr-2" />
//                 New Organization
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="max-w-7xl mx-auto px-4 py-6">

//         <div className="bg-white rounded-lg border-2 border-gray-200 p-6">
//           <div className="flex items-center justify-between mb-6">
//             <div>
//               <h2 className="text-sm font-semibold text-black">ACTIVE ORGANIZATIONS</h2>
//               <p className="text-xs text-gray-500 mt-1">View and manage your configured organizations</p>
//             </div>
//             {organizations.length > 0 && (
//               <button
//                 onClick={() => setShowAddForm(true)}
//                 className="text-xs font-medium px-4 py-2 border-2 border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
//               >
//                 Add New
//               </button>
//             )}
//           </div>
//           {organizations.length > 0 ? (
//             <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
//               {organizations.map((org, index) => (
//                 <OrganizationCard key={org.id || index} org={org} />
//               ))}
//             </div>
//           ) : (
//             <EmptyState />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";
import React, { useState, useEffect } from "react";
import {
  Building2,
  Target,
  Brain,
  ArrowRight,
  ArrowLeft,
  X,
  Check,
  Sparkles,
  HelpCircle,
  Plus,
  Calendar,
  Globe,
  Users,
  Cpu,
  Zap,
  TrendingUp,
  Shield,
  Settings,
  ChevronRight,
  Eye,
  Edit, ChevronDown,
  Trash2
} from "lucide-react";
import CompanyForm from "../../components/forms/CompanyForm";
import ProductServices from "../forms/ProductService";
import CompetitiveContextForm from "../forms/Competetive";
import Complaince from '../forms/Complaince';
import ExistingLeads from '../forms/UploadExistingLeads';
import { useOnboarding } from "@/app/context/onboardingContext";
import { toast } from "react-toastify";
import { axiosPublic } from "@/app/api/constant";
import { useRouter } from "next/navigation";

// const AILoadingOverlay = ({ isVisible }) => {
//   const [dots, setDots] = useState('');

//   useEffect(() => {
//     if (isVisible) {
//       const interval = setInterval(() => {
//         setDots(prev => prev.length >= 3 ? '' : prev + '.');
//       }, 500);
//       return () => clearInterval(interval);
//     }
//   }, [isVisible]);

//   if (!isVisible) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm">
//       <div className="bg-white rounded-xl p-8 shadow-2xl border border-gray-100 max-w-md mx-4">
//         <div className="text-center">
//           <div className="relative mb-6">
//             <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center relative overflow-hidden"
//                  style={{ background: 'linear-gradient(135deg, #0056D2 0%, #003A94 100%)' }}>
//               <Brain className="w-8 h-8 text-white animate-pulse" />
//               <div className="absolute inset-0 bg-white opacity-20 animate-ping rounded-full"></div>
//             </div>
//             <div className="flex justify-center space-x-1 mt-4">
//               <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: '#0056D2' }}></div>
//               <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: '#0056D2', animationDelay: '0.1s' }}></div>
//               <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: '#0056D2', animationDelay: '0.2s' }}></div>
//             </div>
//           </div>
//           <h3 className="text-xs font-bold text-black mb-2">Setting Up Your Organization</h3>
//           <p className="text-xs text-gray-600 mb-4">Configuring your sales environment{dots}</p>
//           <div className="w-full bg-gray-100 rounded-full h-1 mb-4 overflow-hidden">
//             <div className="h-full rounded-full animate-pulse" style={{ backgroundColor: '#0056D2' }}></div>
//           </div>
//           <div className="space-y-2 text-xs text-gray-500">
//             <div className="flex items-center justify-center space-x-2">
//               <div className="w-1 h-1 rounded-full animate-bounce" style={{ backgroundColor: '#0056D2' }}></div>
//               <span>Processing organization data</span>
//             </div>
//             <div className="flex items-center justify-center space-x-2">
//               <div className="w-1 h-1 rounded-full animate-bounce" style={{ backgroundColor: '#0056D2', animationDelay: '0.1s' }}></div>
//               <span>Configuring AI sales settings</span>
//             </div>
//             <div className="flex items-center justify-center space-x-2">
//               <div className="w-1 h-1 rounded-full animate-bounce" style={{ backgroundColor: '#0056D2', animationDelay: '0.2s' }}></div>
//               <span>Finalizing setup</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };


const AILoadingOverlay = ({ isVisible, wsMessages = [], onClose, wsConnection = null }) => {
  const [dots, setDots] = useState('');
  const [expandedItems, setExpandedItems] = useState(new Set());

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setDots(prev => prev.length >= 3 ? '' : prev + '.');
      }, 500);
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  // Function to parse and format WebSocket messages
  const parseWsMessage = (message, index) => {
    try {
      if (typeof message === 'string') {
        const parsed = JSON.parse(message);

        return {
          id: index,
          type: parsed.type || 'unknown',
          title: getMessageTitle(parsed),
          content: getMessageContent(parsed),
          icon: getMessageIcon(parsed.type),
          timestamp: new Date().toLocaleTimeString(),
          raw: parsed
        };
      }
      return {
        id: index,
        type: 'text',
        title: 'Message',
        content: message.length > 60 ? `${message.substring(0, 60)}...` : message,
        icon: '📝',
        timestamp: new Date().toLocaleTimeString(),
        raw: message
      };
    } catch {
      return {
        id: index,
        type: 'text',
        title: 'Raw Message',
        content: message.length > 60 ? `${message.substring(0, 60)}...` : message,
        icon: '📝',
        timestamp: new Date().toLocaleTimeString(),
        raw: message
      };
    }
  };

  const getMessageTitle = (parsed) => {
    switch (parsed.type) {
      case 'text':
        return 'text';
      case 'function_call':
        return `Function: ${parsed.name || 'Unknown'}`;
      case 'task_started':
        return 'Task Started';
      case 'completion':
        return 'Process Complete';
      default:
        return parsed.message || 'Processing';
    }
  };

  const getMessageContent = (parsed) => {
    switch (parsed.type) {
      case 'text':
        return parsed.content || '';
      case 'function_call':
        return `Executing: ${parsed.name || 'Unknown Function'}${parsed.arguments ? `\n\nArguments:\n\`\`\`json\n${JSON.stringify(parsed.arguments, null, 2)}\n\`\`\`` : ''}`;
      case 'task_started':
        return parsed.message || 'Task has been initiated';
      default:
        return parsed.message || JSON.stringify(parsed, null, 2);
    }
  };

  const getMessageIcon = (type) => {
    switch (type) {
      case 'text':
        return '📋';
      case 'function_call':
        return '⚙️';
      case 'task_started':
        return '🚀';
      case 'completion':
        return '✅';
      default:
        return '📋';
    }
  };

  const toggleExpanded = (id) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const renderMarkdownContent = (content) => {
    // Simple markdown to HTML conversion
    let html = content
      .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="bg-gray-100 p-2 rounded text-xs overflow-x-auto"><code class="language-$1">$2</code></pre>')
      .replace(/`([^`]+)`/g, '<code class="bg-gray-100 px-1 rounded text-xs">$1</code>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br>');

    return { __html: html };
  };

  // Handle close button click
  const handleClose = () => {
    const confirmed = window.confirm(
      "If you close this window, the process will continue in the background but you won't be able to see the real-time progress. Are you sure you want to close?"
    );

    if (confirmed) {
      if (wsConnection && wsConnection.readyState === WebSocket.OPEN) {
        wsConnection.close(1000, 'User closed the overlay');
        console.log('WebSocket connection closed by user');
      }

      if (onClose) {
        onClose();
      }
    }
  };

  if (!isVisible) return null;

  // Process messages into accordion format
  const processedMessages = wsMessages.map((message, index) => parseWsMessage(message, index));

  const currentTitle = processedMessages.length > 0 ? "AIA Processing Your Organization" : "Setting Up Your Organization";
  const currentSubtitle = processedMessages.length > 0 ?
    `Real-time AI analysis in progress${dots}` :
    `Configuring your sales environment${dots}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm ">
      <div className="bg-white rounded-xl p-6 shadow-2xl border border-gray-100 w-[70%] max-w-5xl mx-4 relative max-h-[90vh] overflow-hidden ">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200 group z-10"
          title="Close and stop processing"
        >
          <X className="w-5 h-5 text-gray-500 group-hover:text-gray-700" />
        </button>

        <div className="text-center mb-6">
          <h3 className="text-lg font-bold text-black mb-2">{currentTitle}</h3>
          <p className="text-sm text-gray-600 mb-4">{currentSubtitle}</p>

          <div className="w-full bg-gray-100 rounded-full h-2 mb-4 overflow-hidden">
            <div className="h-full rounded-full animate-pulse" style={{ backgroundColor: '#0056D2' }}></div>
          </div>
        </div>

        {/* Accordion Messages Display */}
        <div className="bg-gray-50 rounded-lg border max-h-60  overflow-y-auto">
          {processedMessages.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {processedMessages.map((msg) => (
                <div key={msg.id} className="p-4">
                  <button
                    onClick={() => toggleExpanded(msg.id)}
                    className="w-full flex items-center justify-between text-left hover:bg-gray-100 rounded-lg p-2 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">{msg.icon}</span>
                      <div>
                        <h4 className="text-sm font-medium text-gray-900">{msg.title}</h4>
                        {/* <p className="text-xs text-gray-500">{msg.timestamp}</p> */}
                      </div>
                    </div>
                    {expandedItems.has(msg.id) ?
                      <ChevronDown className="w-4 h-4 text-gray-400" /> :
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    }
                  </button>

                  {expandedItems.has(msg.id) && (
                    <div className="mt-3 pl-8 pr-4">
                      <div
                        className="text-sm text-gray-700 prose prose-sm max-w-none"
                        dangerouslySetInnerHTML={renderMarkdownContent(msg.content)}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-gray-500">
              <div className="animate-spin w-6 h-6 border-2 border-gray-300 border-t-blue-500 rounded-full mx-auto mb-3"></div>
              <p className="text-sm">Waiting for AIA processing to begin...</p>
            </div>
          )}
        </div>

        {/* Progress indicator */}
        <div className="mt-4 flex items-center justify-center space-x-2 text-sm text-gray-500">
          <div className="animate-spin w-4 h-4 border border-gray-300 border-t-blue-500 rounded-full"></div>
          <span>Processing... {processedMessages.length} steps completed</span>
        </div>

        {/* Close button at bottom */}
        <div className="mt-6  pt-4 border-t border-gray-200">
          <button
            onClick={handleClose}
            className="w-full px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
          >
            Close
          </button>
        </div>
        <div></div>
      </div>
    </div>
  );
};
export default function OrganizationDashboard() {
  const router = useRouter()
  const [showAddForm, setShowAddForm] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setLoading] = useState(false);
  const [isCompletionLoading, setIsCompletionLoading] = useState(false);
  const [organizations, setOrganizations] = useState([]);
  const { formData, completeOnboarding, resetOnboarding, updateMultipleFields, uploadedFile } = useOnboarding();
  const [isOrganizationUpdate, setIsOrganizationUpdate] = useState(false);
  const [orgUpdateId, setOrgUpdateId] = useState(null);
  const [wsConnection, setWsConnection] = useState(null);
  const [wsMessages, setWsMessages] = useState([]);
  const [productLimit, setProductLimit] = useState(10);
  const [isNextDisabled, setIsNextDisabled] = useState(false);

  async function getOrganizationDetails() {
    await axiosPublic.get("onboarding/get-organizations",
      { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
      .then(res => setOrganizations(res.data.organizations))
      .catch(err => console.log(err));
  }

  async function getLimitations() {
    const res = await axiosPublic.get('v1/product-limitations', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    setProductLimit(res.data.plan_products);
  }

  useEffect(() => {
    getOrganizationDetails();
  }, []);

  function decodeJwtWithoutLibrary(token) {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error("Invalid JWT format");
    }

    const payloadBase64 = parts[1];
    const decodedPayload = atob(payloadBase64); // Decode Base64
    return JSON.parse(decodedPayload); // Parse JSON string
  }

  const { user_id } = decodeJwtWithoutLibrary(localStorage.getItem('token') || "");

  async function getOrg(id) {

    await axiosPublic.get(`/onboarding/get-org-data/${id}`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
      .then(res => {
        updateMultipleFields({
          organizationData: res.data.organization,
          productServicesData: res.data.productServices,
          competitiveContextData: res.data.competitiveContexts,
          complianceSettingsData: res.data.complianceSettings,
        });
        getLimitations();
        setShowAddForm(true);
        setIsOrganizationUpdate(true);
        setOrgUpdateId(id);
      })
      .catch(err => {
        console.error(err);
        toast.error("Error fetching organization data");
      })

  }

  const steps = [
    { number: 1, title: "Organization Setup", subtitle: "Basic company information", icon: Building2, active: currentStep === 1, completed: currentStep > 1 },
    { number: 2, title: "Upload Existing Leads", subtitle: "Leads", icon: Target, active: currentStep === 2, completed: currentStep > 2 },
    { number: 3, title: "Product Portfolio", subtitle: "Services & offerings", icon: Target, active: currentStep === 3, completed: currentStep > 3 },
    { number: 4, title: "Market Intelligence", subtitle: "Competitive landscape", icon: TrendingUp, active: currentStep === 4, completed: currentStep > 4 },
    // {number: 5, title: "Compliance Framework", subtitle: "Security & regulations", icon: Shield, active: currentStep === 5, completed: currentStep > 5}
  ];

  const [formErrors, setFormErrors] = useState({});

  const validateStep1 = () => {
    const errors = {};
    const data = formData.organizationData || {};
    if (!data.company_name?.trim()) { errors.company_name = 'Company name is required'; }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = async () => {
    if (currentStep === 1 && !validateStep1()) return;
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
    setCurrentStep(currentStep + 1);
  };

  const createorganization = async () => {
    try {
      const usageResponse = await axiosPublic.get('/user/get-orgs-limit', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        }
      });

      if (usageResponse.data.allowedOrganizations === 0) {
        toast.error('You have reached your Organization limit. Please upgrade your plan to create more Organization.');
        return;
      }

      getLimitations();

      setShowAddForm(true)

    } catch (err) {
      console.error(err.response.data?.message);
      toast.error(err.response.data?.message)
    }
  }
  const handlePrev = () => {
    if (currentStep > 1) { setCurrentStep(currentStep - 1); }
  };

  // const handleComplete = async () => {
  //   setIsCompletionLoading(true);
  //   try {
  //     const res = await axiosPublic.post('/onboarding/create-onboarding-data', formData, {
  //       headers: {Authorization: `Bearer ${localStorage.getItem('token')}`}});
  //     toast.success("Onboarding completed!");
  //     completeOnboarding();
  //     resetOnboarding();    
  //     setCurrentStep(1);  
  //     getOrganizationDetails();  
  //     setShowAddForm(false);
  //   } catch (error) {
  //     toast.error("Error submitting onboarding data");
  //     console.error("Full error:", error);
  //   } finally {
  //     setIsCompletionLoading(false);
  //   }
  // };

  const initializeWebSocket = (orgId) => {
    const ws = new WebSocket('http://localhost:8052/run-live-agent');

    // Store the WebSocket connection in state
    setWsConnection(ws);

    ws.onopen = () => {
      console.log('WebSocket connection established');
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        console.log('WebSocket message received:', data);

        // Add message to the messages array
        setWsMessages(prev => [...prev, event.data]);

        // Check if we received a session ID
        if (data.session_id) {
          // Prepare products and descriptions arrays
          let products = [];
          let product_descriptions = [];
          formData.productServicesData.forEach(prod => {
            products.push(prod.product_name || "");
            product_descriptions.push(prod.product_services_description || "");
          });

          // Create the query object
          const queryObject = {
            client_org: formData,
            client_id: orgId  // Using org_id as client_id
          };

          // Send message with session_id and stringified query
          const messageToSend = {
            session_id: data.session_id,
            query: JSON.stringify(queryObject)
          };

          ws.send(JSON.stringify(messageToSend));
          console.log('Sent to WebSocket:', messageToSend);
        }

        // Check for completion message or any termination signal
        if (data.status === 'completed' || data.type === 'completion') {
          // Automatically close the overlay when processing is complete
          setTimeout(() => {
            setIsCompletionLoading(false);
            setWsMessages([]);
            setWsConnection(null);
            ws.close();
          }, 2000); // Give user 2 seconds to see completion message
        }

      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
        setWsMessages(prev => [...prev, event.data]); // Add raw message if parsing fails
      }
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      toast.error("WebSocket connection error");
    };

    ws.onclose = (event) => {
      console.log('WebSocket connection closed:', event.code, event.reason);
      // Clean up state when connection closes
      setWsConnection(null);
      setIsCompletionLoading(false);
      setWsMessages([]);
      resetOnboarding();
      setCurrentStep(1);
      getOrganizationDetails();
      setShowAddForm(false);

      // If connection was closed unexpectedly (not by user), you might want to show an error
      if (event.code !== 1000) { // 1000 is normal closure
        console.log('WebSocket closed unexpectedly');
      }
    };
  };

  const handleComplete = async () => {
    setIsCompletionLoading(true);
    setWsMessages([]);
    try {
      // First API call - create onboarding data
      const res = await axiosPublic.post('/onboarding/create-onboarding-data', formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });

      toast.success("Onboarding completed!");

      // Check if file is present and make second API call
      if (uploadedFile && uploadedFile.file) {
        try {
          // Create FormData for file upload
          const fileFormData = new FormData();
          fileFormData.append('file', uploadedFile.file);
          fileFormData.append('client_id', res.data.org_id); // Assuming org_id comes from response

          // Second API call - upload file
          const fileUploadRes = await axiosPublic.post('project/orgLeadUpload/excel', fileFormData, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
              'Content-Type': 'multipart/form-data'
            }
          });

          toast.success("File uploaded successfully!");
          console.log("File upload response:", fileUploadRes.data);



        } catch (fileError) {
          console.error("File upload error:", fileError);
          toast.error("Onboarding completed but file upload failed");
          // You might want to update file status to error here
          updateFileStatus('error', 'Failed to upload file to server');

        }
      }
      const email = JSON.parse(localStorage.getItem("email") || '""'); // safe pars
      const json = {
        // "email":localStorage.getItem("email"),
        email,
        "userId": user_id,
        "orgId": res.data.org_id
      }

      axiosPublic.post('user/update-payment-org', json, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
        .then(res => console.log(res))
        .catch(err => console.log(err));

      let products = [];
      let product_des = [];

      formData.productServicesData.forEach(prod => {
        products.push(prod.product_name || "");
        product_des.push(prod.product_services_description || "");
      });

      const jsonData = {
        "org_id": res.data.org_id,
        "onboardPhase": true,
        "client_org_name": formData.organizationData.company_name,
        "client_org_description": formData.organizationData.company_bio || "",
        "products": products,
        "products_description": product_des
      }
      axiosPublic.post('project/start-project', jsonData, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })

      if (res.status === 201) {
        console.log("Status 201 confirmed - initializing WebSocket");
        // Initialize WebSocket connection
        initializeWebSocket(res.data.org_id);
      } else {
        console.log("Status was not 201, it was:", res.status);
        setIsCompletionLoading(false);
        completeOnboarding();
        resetOnboarding();
        setCurrentStep(1);
        getOrganizationDetails();
        setShowAddForm(false);
      }


    } catch (error) {
      toast.error("Error submitting onboarding data");
      console.error("Full error:", error);
      setIsCompletionLoading(false);
      setWsMessages([]);
      setWsConnection(null);
    }
  };

  const handleUpdate = async () => {


    setIsCompletionLoading(true);
    try {
      const res = await axiosPublic.post(`/onboarding/update-org-data/${orgUpdateId}`, formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      toast.success("Onboarding completed!");

      if (uploadedFile && uploadedFile.file) {
        try {
          // Create FormData for file upload
          const fileFormData = new FormData();
          fileFormData.append('file', uploadedFile.file);
          fileFormData.append('client_id', res.data.org_id); // Assuming org_id comes from response

          // Second API call - upload file
          const fileUploadRes = await axiosPublic.post('project/orgLeadUpload/excel', fileFormData, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
              'Content-Type': 'multipart/form-data'
            }
          });

          toast.success("File uploaded successfully!");
          console.log("File upload response:", fileUploadRes.data);

        } catch (fileError) {
          console.error("File upload error:", fileError);
          toast.error("Onboarding completed but file upload failed");
          // You might want to update file status to error here
          updateFileStatus('error', 'Failed to upload file to server');
        }
      }
      let products = [];
      let product_des = [];

      formData.productServicesData.forEach(prod => {
        products.push(prod.product_name || "");
        product_des.push(prod.product_services_description || "");
      });

      const jsonData = {
        "org_id": res.data.org_id,
        "onboardPhase": true,
        "client_org_name": formData.organizationData.company_name,
        "client_org_description": formData.organizationData.company_bio || "",
        "products": products,
        "products_description": product_des
      }
      axiosPublic.post('project/start-project', jsonData, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      completeOnboarding();
      resetOnboarding();
      setCurrentStep(1);
      getOrganizationDetails();
      setShowAddForm(false);
    } catch (error) {
      toast.error("Error submitting onboarding data");
      console.error("Full error:", error);
    } finally {
      setIsCompletionLoading(false);
      setIsOrganizationUpdate(false);
      setOrgUpdateId(null);
    }
  };

  const handleBackToDashboard = () => {
    setShowAddForm(false);
    setCurrentStep(1);
    setIsOrganizationUpdate(false);
    setOrgUpdateId(null);
    resetOnboarding();
  };

  const handleDeleteOrganization = async (orgId) => {
    try {
      // Optional: Show confirmation dialog
      const confirmed = window.confirm('Are you sure you want to delete this organization?');
      if (!confirmed) return;

      // Call your delete API
      const response = await axiosPublic.post(`/onboarding/delete-organization/${orgId}`, {}, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })

      if (response.status) {
        // Remove the organization from local state
        setOrganizations(prev => prev.filter(org => org.org_id !== orgId));
        // Optional: Show success message
        toast.success('Organization deleted successfully');
      } else {
        throw new Error('Failed to delete organization');
      }
    } catch (error) {
      console.error('Error deleting organization:', error);
      // Optional: Show error message to user
      toast.error(error.response.data.message || 'Failed to delete organization. Please try again.');
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="bg-white p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-xs font-bold text-black mb-1">ORGANIZATION SETUP</h2>
              <p className="text-xs text-gray-600">Configure your organization's basic information and settings</p>
            </div>
            <CompanyForm errors={formErrors} onNextButtonDisable={setIsNextDisabled} />
          </div>
        );
      case 2:
        return (
          <div className="bg-white p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-xs font-bold text-black mb-1">UPLOAD EXISTING LEADS</h2>
              <p className="text-xs text-gray-600">Upload your existing leads from an Excel file (.xlsx, .xls) or CSV file.</p>
            </div>
            <ExistingLeads />
          </div>
        );
      case 3:
        return (
          <div className="bg-white p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-xs font-bold text-black mb-1">PRODUCT PORTFOLIO</h2>
              <p className="text-xs text-gray-600">Define your products and services for targeted sales strategies</p>
            </div>
            <ProductServices limit={productLimit} />
          </div>
        );
      case 4:
        return (
          <div className="bg-white p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-xs font-bold text-black mb-1">MARKET INTELLIGENCE</h2>
              <p className="text-xs text-gray-600">Analyze competitive landscape and market positioning</p>
            </div>
            <CompetitiveContextForm />
          </div>
        );
      // case 5:
      //   return (
      //     <div className="bg-white p-6 sm:p-8">
      //       <div className="mb-6">
      //         <h2 className="text-xs font-bold text-black mb-1">COMPLIANCE FRAMEWORK</h2>
      //         <p className="text-xs text-gray-600">Set up security protocols and regulatory compliance</p>
      //       </div>
      //       <Complaince />
      //     </div>
      //   );
      default:
        return null;
    }
  };

  const OrganizationCard = ({ org, onDelete }) => {

    const formatDateTime = (dateString) => {
      if (!dateString) return 'N/A';
      const date = new Date(dateString);
      const dateStr = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
      const timeStr = date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
      return `${dateStr} at ${timeStr}`;
    };

    return (

      <div className="group bg-white rounded-lg border border-gray-200 hover:border-blue-200 hover:shadow-md p-5 transition-all duration-300 hover:-translate-y-1">

        {/* Top Row: Logo + Company Name + Actions */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center border border-blue-100"
              style={{ backgroundColor: '#f0f7ff' }}
            >
              <Building2 className="w-3 h-3" style={{ color: '#0056D2' }} />
            </div>
            <h3 className="text-xs text-black">{org.company_name}</h3>
          </div>

          {/* Action Buttons on Right End */}
          <div className="flex items-center space-x-2">
            <div className="relative group/tooltip">
              <button className="p-1 rounded-lg border border-gray-200 text-gray-600 hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200" onClick={() => { getOrg(org.org_id) }}>
                <Edit className="w-3 h-3" />
              </button>
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap">
                Edit Organization
              </div>
            </div>

            <div className="relative group/tooltip">
              <button className="p-1 rounded-lg border border-gray-200 text-gray-600 hover:border-red-200 hover:text-red-600 hover:bg-red-50 transition-all duration-200" onClick={() => { onDelete(org.org_id) }}>
                <Trash2 className="w-3 h-3" />
              </button>
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap">
                Delete Organization
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-1 mb-3 pb-2 border-b border-gray-100">
          <Calendar className="w-3 h-3 text-gray-400" />
          <span className="text-xs text-gray-500">Created {formatDateTime(org.created_at)}</span>
        </div>

        {/* Status & Performance */}
        <div className="space-y-1 mb-1">
          <div className="flex items-center justify-between py-1">
            <span className="text-xs text-gray-600">Status</span>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-xs font-medium text-gray-900">Live</span>
            </div>
          </div>

          <div className="flex items-center justify-between py-1">
            <span className="text-xs text-gray-600">Performance</span>
            <div className="flex items-center space-x-1">
              <TrendingUp className="w-3 h-3 text-green-500" />
              <span className="text-xs font-medium text-gray-900">Growing</span>
            </div>
          </div>
        </div>
        {org.organization_reports &&
          <button onClick={() => router.push(`/Reports?org_id=${org.org_id}`)} className="w-full bg-gradient-to-r from-[#0056D2] to-blue-600 text-white py-2 rounded-xl text-xs font-bold hover:shadow-lg hover:scale-105 transition-all duration-200 group-hover:shadow-md" >
            View Report
          </button>}
      </div>
    )
  };



  const EmptyState = () => (
    <div className="text-center py-12">
      <div className="w-16 h-16 mx-auto rounded-xl flex items-center justify-center mb-4 border-2 border-dashed border-gray-200">
        <Building2 className="w-8 h-8 text-gray-400" />
      </div>
      <h3 className="text-sm font-bold text-black mb-2">No Organizations Configured</h3>
      <p className="text-xs text-gray-600 mb-6 max-w-sm mx-auto leading-relaxed">
        Start building your sales pipeline by setting up your first organization. Configure products, competitive intel, and compliance settings.
      </p>
      <button
        onClick={createorganization}
        className="inline-flex items-center text-xs px-6 py-3 text-white rounded-lg font-medium transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5"
        style={{ backgroundColor: '#0056D2' }}
      >
        <Plus className="w-4 h-4 mr-2" />
        Create Organization
      </button>
    </div>
  );

  if (showAddForm) {
    return (
      <div className="min-h-screen bg-gray-50 overflow-hidden relative">
        {/* AI Loading Overlay */}
        <AILoadingOverlay isVisible={isCompletionLoading} wsMessages={wsMessages}
          onClose={() => {
            setIsCompletionLoading(false);
            setWsMessages([]);
            setWsConnection(null);
            setShowAddForm(false);
          }}
          wsConnection={wsConnection} />

        {/* Header for form */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleBackToDashboard}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors mr-2"
                  disabled={isCompletionLoading}
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <Brain className="w-8 h-8 text-blue-500" />
                <span className="text-xl font-bold text-gray-900">
                  {isOrganizationUpdate ? "Update" : "Create"} Organization
                </span>
              </div>
              <button
                onClick={handleBackToDashboard}
                className="text-gray-500 cursor-pointer hover:text-gray-700 transition-colors duration-300 p-2 rounded-lg hover:bg-gray-100"
                disabled={isCompletionLoading}
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-start overflow-hidden">
          {/* Sidebar */}
          <div className="hidden lg:block w-72 bg-white p-6 border-r border-gray-200 min-h-screen">
            <div className="space-y-16">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  <div
                    className={`flex items-center space-x-4 p-2 rounded-2xl transition-all duration-300 ${step.completed
                      ? "bg-green-50 border border-green-200"
                      : step.active
                        ? "bg-blue-50 border border-blue-200"
                        : "bg-gray-50 border border-gray-200"
                      }`}
                  >
                    <div className="relative">
                      {index < steps.length - 1 && (
                        <div
                          className={`absolute top-full left-1/2 transform -translate-x-1/2 w-px h-32 z-0 transition-colors duration-300 ${step.completed ? "bg-green-300" : "bg-gray-200"
                            }`}
                        />
                      )}

                      <div
                        className={`relative z-10 w-12 h-12 rounded-xl flex items-center justify-center font-semibold transition-all duration-300 ${step.completed
                          ? "bg-green-500 text-white"
                          : step.active
                            ? "bg-blue-500 text-white"
                            : "bg-gray-200 text-gray-600"
                          }`}
                      >
                        {step.completed ? (
                          <Check className="w-6 h-6" />
                        ) : (
                          <span className="text-sm">{step.number}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex-1">
                      <div
                        className={`text-xs transition-colors duration-300 ${step.completed || step.active
                          ? "text-gray-900"
                          : "text-gray-500"
                          }`}
                      >
                        STEP {step.number}: {step.title}
                      </div>
                      <div
                        className={`text-xs transition-colors duration-300 ${step.completed || step.active
                          ? "text-gray-600"
                          : "text-gray-400"
                          }`}
                      >
                        {step.subtitle}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile steps indicator */}
          <div className="lg:hidden w-full bg-white border-b border-gray-200 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Step {currentStep} of {steps.length}</span>
              <span className="font-medium">{steps[currentStep - 1]?.title}</span>
            </div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / steps.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Form content */}
          <div className="flex-1 lg:max-w-3xl">
            {renderStepContent()}

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 sm:px-8">
              <button
                onClick={handlePrev}
                disabled={currentStep === 1 || isCompletionLoading}
                className="w-full sm:w-auto flex items-center justify-center text-xs space-x-2 px-6 py-3 border border-gray-300 hover:border-gray-400 text-gray-700 hover:text-gray-900 rounded-xl font-semibold transition-all duration-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Previous</span>
              </button>

              <button
                onClick={currentStep === 4 ? isOrganizationUpdate ? handleUpdate : handleComplete : handleNext}
                disabled={isLoading || isCompletionLoading || isNextDisabled}
                className="w-full sm:w-auto flex items-center justify-center text-xs space-x-2 px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : currentStep === 4 ? (
                  <>
                    <span>{isOrganizationUpdate ? "Update" : "Submit"}</span>
                    <Sparkles className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    <span>Next</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b-2 border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center border-2 border-blue-100"
                style={{ backgroundColor: '#f0f7ff' }}>
                <Building2 className="w-5 h-5" style={{ color: '#0056D2' }} />
              </div>
              <div>
                <h1 className="text-sm font-bold text-black">
                  ORGANIZATIONS DASHBOARD
                </h1>
                <p className="text-xs text-gray-600">
                  Manage and track your projects by organization
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-4 text-xs">
                <div className="flex items-center space-x-2 px-3 py-2 bg-blue-50 rounded-lg border border-blue-100">
                  <Users className="w-4 h-4" style={{ color: '#0056D2' }} />
                  <span className="font-medium text-gray-700">{organizations.length} Active Organizations</span>
                </div>
                <div className="flex items-center space-x-2 px-3 py-2 bg-green-50 rounded-lg border border-green-100">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="font-medium text-gray-700">Performance Tracking</span>
                </div>
              </div>
              <button
                onClick={createorganization}
                className="inline-flex items-center justify-center px-5 py-2 text-xs text-white rounded-lg font-medium transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5 border border-transparent"
                style={{ backgroundColor: '#0056D2' }}
              >
                <Plus className="w-4 h-4 mr-2" />
                New Organization
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-6">

        <div className="bg-white rounded-lg border-2 border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-sm font-semibold text-black">ACTIVE ORGANIZATIONS</h2>
              <p className="text-xs text-gray-500 mt-1">View and manage your configured organizations</p>
            </div>
            {organizations.length > 0 && (
              <button
                onClick={createorganization}
                className="text-xs font-medium px-4 py-2 border-2 border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
              >
                Add New
              </button>
            )}
          </div>
          {organizations.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
              {organizations.map((org, index) => (
                <OrganizationCard
                  key={org.id || index}
                  org={org}
                  onDelete={(id) => handleDeleteOrganization(id)}
                />
              ))}
            </div>
          ) : (
            <EmptyState />
          )}
        </div>
      </div>
    </div>
  );
}

