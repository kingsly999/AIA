// "use client"
// import React, { useState, useEffect, memo } from 'react';
// import { User, Mail, MapPin, Building, Calendar, ExternalLink, Search, Filter, Plus, X, Save, Send, ChevronDown } from 'lucide-react';
// import { axiosPublic } from '@/app/api/constant';
// import axios from 'axios';
// import Image from 'next/image';

// const LeadsDashboard = ({execId, curStatus, subStatus, isOpen}) => {
//   const [leads, setLeads] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filterBy, setFilterBy] = useState('all');
//   const [filterData, setFilterData] = useState(null);
//   const [showFilterForm, setShowFilterForm] = useState(false);
//   const [formData, setFormData] = useState(null);
//   const [saving, setSaving] = useState(false);
  
//   // New state for row selection and actions
//   const [selectedRows, setSelectedRows] = useState(new Set());
//   const [isEnrichingEmails, setIsEnrichingEmails] = useState(false);
//   const [isSendingCampaign, setIsSendingCampaign] = useState(false);

//   useEffect(() => {
//     // Market Research completed - show filter form
//     if (curStatus === "Market Research" && subStatus === "Completed") {
//       fetchFilterData();
//     }
//     // Lead Generation failed - show filter form
//     else if (curStatus === "Lead Generation" && subStatus === "No Leads Generated") {
//       fetchFilterData();
//     }
//     // Lead Generation completed or other status - show leads table
//     else if (curStatus === "Lead Generation" && subStatus === "Completed") {
//       fetchLeads();
//     }
//     // Any other status that should show leads
//     else if (curStatus !== "Market Research" && curStatus !== "Lead Generation") {
//       fetchLeads();
//     }
//   }, [curStatus, subStatus, execId]);

//   const handleProceed = async () => {
//     const body = {
//       projectPhase: true,
//       execid: execId,
//     }
//     await axiosPublic.post('project/start-project', body, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       })
//   }

//     const retry = async () => {

//     // const body = {
//     //   status: "Market Research",
//     //   sub_status: "Completed",
//     // }

//     // await axiosPublic.put(`project/project-status-update/${execId}`,body)
//     if (showFilterForm) {
//                 fetchFilterData();

//     }else{
//       fetchLeads
//     }

//           setError(null)
//   }

//   const fetchLeads = async () => {
//     setLoading(true);
//     setShowFilterForm(false);
//     await axiosPublic.get(`api/leads/execution/${execId}`)
//     .then(res => {
//       const leadsData = res.data.data;
//       setLeads(leadsData);
//       // Clear selected rows when leads are refreshed
//   const preSelectedLeads = new Set(
//         leadsData
//           .filter(lead => Boolean(lead.status === true))
//           .map(lead => lead.id)
//       );
      
//       setSelectedRows(preSelectedLeads);    })
//     .catch(err => {
//       setError(err.response?.data?.message || "Error while fetching leads data");
//     })
//     .finally(() => {
//       setLoading(false);
//     });
//   };

//   const fetchFilterData = async () => {
//     setLoading(true);
//     try {
//       const token = localStorage.getItem("token");
//       const response = await axiosPublic.get(`project/campaign-filters?execution_id=${execId}`, {
//       headers: {
//         Authorization: `Bearer ${token}`, // attach token
//       },
//     });
//       setFilterData(response.data);
      
//       if (response.data.filter) {
//         const filter = response.data.filter.prospect_research;
//         setFormData({
//           person_titles: filter.person_titles || [],
//           person_seniorities: filter.person_seniorities || [],
//           organization_locations: filter.organization_locations || [],
//           q_organization_keywords: filter.q_organization_keywords || [],
//           email_status: filter.email_status || filter.email_status || [],
//         });
//       } else {
//         setFormData({
//          person_titles:  [],
//           person_seniorities:  [],
//           organization_locations:  [],
//           q_organization_keywords: [],
//           email_status:  [],
//         });
//       }
//       setShowFilterForm(true);
//     } catch (err) {
//       setError(err.response?.data?.message || "Error while fetching filter data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleRemoveItem = (field, item) => {
  
//     console.log([field],formData[field].filter(i => i !== item));
    
//     setFormData(prev => ({
//       ...prev,
//       [field]: prev[field].filter(i => i !== item)
//     }));
    
//   };

//   const handleAddItem = (field, newItem) => {
//     if (newItem.trim() && !formData[field].includes(newItem.trim())) {
//       setFormData(prev => ({
//         ...prev,
//         [field]: [...prev[field], newItem.trim()]
//       }));
//     }
//   };

//   const handleUpdateFilters = async () => {
//     setSaving(true);
//     try {
//       const data = {
//         filter: {   
//             ...filterData?.filter?.prospect_research,
//             ...formData
//         }
//       }
//       const token = localStorage.getItem("token");
//       const response = await axiosPublic.put(`project/update-campaign-filters?execution_id=${execId}`, data,{
//       headers: {
//         Authorization: `Bearer ${token}`, // attach token
//       },
//     });
      
//       if (response.status === 200) {
//         const jsonData = {
//           apollo_lead_gen: true,
//           projectPhase: true,
//           execid: execId,
//         }
//         await axiosPublic.post(`project/start-project`, jsonData, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       });
        
//         setShowFilterForm(false);
//         setLoading(true);
//         setTimeout(() => {
//           setLoading(false);
//         }, 2000);
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || "Error while updating filters");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // Row selection handlers
//   const handleRowSelect = (leadId,email) => {
//     if (curStatus == "Lead Generation" && email !== "email_not_found@domain.com" ) {
//          setSelectedRows(prev => {
//       const newSet = new Set(prev);
//       if (newSet.has(leadId)) {
//         newSet.delete(leadId);
//       } else {
//         newSet.add(leadId);
//       }
//       return newSet;
//     });
//     }
 
//   };

//   const handleSelectAll = () => {
//     if (selectedRows.size === filteredLeads.length ) {
//       setSelectedRows(new Set());
//     } else {
//       setSelectedRows(new Set(filteredLeads.map((lead) => {
//         console.log(lead.email);
        
//         if (lead.email !== "email_not_found@domain.com") {
//           return  lead.id
//         }
//     })));
//     }
//   };

//   // Get selected leads data
//   const getSelectedLeadsData = () => {
//     return leads.filter(lead => selectedRows.has(lead.id));
//   };

//   // Check if selected leads have emails
//   const selectedLeadsWithEmails = getSelectedLeadsData().filter(lead => lead.email!=="email_not_unlocked@domain.com");
//   const selectedLeadsWithoutEmails = getSelectedLeadsData().filter(lead => lead.email == "email_not_unlocked@domain.com"
// );

//   // Email enrichment handler
//   const handleEmailEnrich = async () => {
//     const selectedLeadsData = getSelectedLeadsData();
//     if (selectedLeadsData.length === 0) return;

//     setIsEnrichingEmails(true);
//     try {
//       // Update status to true for selected leads in the payload
//       const leadsWithUpdatedStatus = selectedLeadsData.map(lead => ({
//         ...lead,
//         status: true
//       }));

//       const payload = {
//         execution_id: execId,
//         data: leadsWithUpdatedStatus
//       };

//       const response = await axios.post('http://localhost:8445/email-enrich-leads', payload);
      
//       if (response.status === 200) {
//         // Refresh leads after enrichment
//         await fetchLeads();
        
//         // Keep the rows selected if the API returns success
//         if (response.data.status === true) {
//           // Rows remain selected due to fetchLeads auto-selection logic
//         }
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || "Error while enriching emails");
//     } finally {
//       setIsEnrichingEmails(false);
//     }
//   };

//   // Send campaign handler
// const handleSendCampaign = async () => {
//   const selectedLeadsData = getSelectedLeadsData();

//   if (selectedLeadsData.length === 0 || selectedLeadsWithEmails.length === 0) return;

//   // Show confirmation popup
//   const confirmed = window.confirm(
// "Once you launch the campaign, lead selections and email access will be locked. Would you like to continue?"  );

//   if (!confirmed) return; // Exit if user cancels

//   setIsSendingCampaign(true);

//   try {
//     // Get only lead IDs
//     const leadsWithUpdatedStatus = selectedLeadsData.map((lead) => lead.id);

//     const payload = {
//       execution_id: execId,
//       ids: leadsWithUpdatedStatus,
//     };

//     // Send activation API
//     const response = await axiosPublic.put("api/activate-leads", payload);

//     if (response.status === 200) {
//       // Start the project
//       await axiosPublic.post("project/start-project", {
//         projectPhase: true,
//         execid: execId,
//       }, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       });

//       // Refresh leads
//       await fetchLeads();
//     }
//   } catch (err) {
//     setError(err.response?.data?.message || "Error while sending campaign");
//   } finally {
//     setIsSendingCampaign(false);
//   }
// };


// // Child input - stable, memoized
// const AddItemInput = memo(({ field, placeholder, onAddItem }) => {
//   const [newItem, setNewItem] = useState('');

//   return (
//     <div className="flex gap-2 mt-3">
//       <input
//         type="text"
//         value={newItem}
//         onChange={(e) => setNewItem(e.target.value)}
//         placeholder={placeholder}
//         className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md 
//                    focus:outline-none focus:border-[#0056D2] focus:ring-1 focus:ring-[#0056D2]"
//         onKeyDown={(e) => {
//           if (e.key === 'Enter') {
//             onAddItem(field, newItem);
//             setNewItem('');
//           }
//         }}
//       />
//       <button
//         onClick={() => {
//           onAddItem(field, newItem);
//           setNewItem('');
//         }}
//         className="px-3 py-2 bg-[#0056D2] text-white rounded-md text-sm 
//                    hover:bg-blue-700 transition-colors"
//       >
//         <Plus className="h-4 w-4" />
//       </button>
//     </div>
//   );
// });

// const AddDropDown = memo(({ field, onAddItem }) => {
//   const [selectedItem, setSelectedItem] = useState('');
//   const [value,setvalue]=useState([])
//   const emaildropdown=["verified","unverified","likely to engage","unavailable"]
//   const Seniorities=["owner","founder","c_suite","partner","vp","head","director","manager","senior","entry","intern"]

//   useEffect(()=>{
//   if (field == "email_status") {
//     setvalue(emaildropdown)
//   }else{
//         setvalue(Seniorities)
//   }
//   },[])



//   const handleChange = (e) => {
//     const selectedValue = e.target.value;
//     setSelectedItem(selectedValue);
//     onAddItem(field, selectedValue);
//   };

//   return (
//    <div className="relative flex gap-2 mt-3">
//   <select
//     value={selectedItem}
//     onChange={handleChange}
//     className="appearance-none w-full px-4 py-2 text-sm bg-white border border-gray-300 rounded-md 
//                focus:outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2] 
//                shadow-sm pr-10 cursor-pointer transition duration-150 ease-in-out"
//   >
//     <option value="" disabled>
//       Select an option
//     </option>
//     {value.map((val, i) => (
//       <option key={i} value={val}>
//         {val}
//       </option>
//     ))}
//   </select>

//   {/* Chevron Icon */}
//   <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
//     <ChevronDown className="w-4 h-4 text-gray-500" />
//   </div>
// </div>

//   );
// });


// const FilterSection = memo(({ field, label, values, onRemoveItem, onAddItem }) => {
//   return (
//     <div className="space-y-3">
//       <h4 className="text-sm font-medium text-gray-900">{label}</h4>

//       <div className="flex flex-wrap gap-2">
//         {values.map((item, index) => (
//           <div
//             key={index}
//             className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 
//                        text-sm rounded-full border border-blue-200 hover:bg-blue-100 transition-colors"
//           >
//             <span className="text-xs">{item}</span>
//             <button
//               onClick={() => onRemoveItem(field, item)}
//               className="text-blue-500 hover:text-blue-700 ml-1"
//               title="Remove filter"
//             >
//               <X className="h-3 w-3" />
//             </button>
//           </div>
//         ))}
//       </div>

//       {field == "email_status" ||field ==  "person_seniorities"?
//             <AddDropDown field={field} value={values} onAddItem={onAddItem} />:
//                   <AddItemInput field={field} placeholder={`Add ${label.toLowerCase()}`} onAddItem={onAddItem} />
//       }

//     </div>
//   );
// });

//   const filteredLeads = leads.filter(lead => {
//     const matchesSearch =
//       lead.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       lead.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       lead.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       lead.organization_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       lead.email?.toLowerCase().includes(searchTerm.toLowerCase());

//     const matchesFilter =
//       filterBy === 'all' ||
//       (filterBy === 'with_email' && lead.email!=="email_not_unlocked@domain.com") ||
//       (filterBy === 'without_email' && lead.email === "email_not_unlocked@domain.com") 

//     return matchesSearch && matchesFilter;
//   });

//   const formatDate = (dateString) => {
//     if (!dateString) return '-';
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   // Market Research in progress
//   if (curStatus === "Market Research" && subStatus !== "Completed") {
//     return (
//       <div className="min-h-[50vh] bg-gray-50 flex items-center justify-center p-4">
//         <div className="text-center p-6 sm:p-8 bg-white rounded-lg shadow-sm max-w-md w-full">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0056D2] mx-auto mb-4"></div>
//           <p className="text-sm text-black">Please wait while we conduct market research...</p>
//         </div>
//       </div>
//     );
//   }

//   // Lead Generation in progress
//   if (curStatus === "Lead Generation" && subStatus === "In Progress") {
//     return (
//       <div className="min-h-[50vh] bg-gray-50 flex items-center justify-center p-4">
//         <div className="text-center p-6 sm:p-8 bg-white rounded-lg shadow-sm max-w-md w-full">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0056D2] mx-auto mb-4"></div>
//           <p className="text-sm text-black">Generating leads based on your filters...</p>
//           <p className="text-xs text-gray-500 mt-2">This may take a few minutes</p>
//         </div>
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="min-h-[50vh] bg-white flex items-center justify-center p-4">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0056D2] mx-auto"></div>
//           <p className="text-sm text-black mt-2">
//             {showFilterForm ? "Loading filter configuration..." : "Loading leads..."}
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     console.log(error);
    
//     return (
//       <div className="min-h-[50vh] bg-white flex items-center justify-center p-4">
//         <div className="text-center max-w-md w-full">
//           <p className="text-sm text-red-500 mb-4">Error: {error}</p>
//           <button
//             // onClick={showFilterForm ? fetchFilterData : fetchLeads}
//                         onClick={retry}

//             className="px-4 py-2 bg-[#0056D2] text-white text-sm rounded hover:bg-blue-700 transition-colors"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }


// if (showFilterForm) {
//   console.log("hi",showFilterForm);
  
// }
//   // Show filter form for Market Research completed or Lead Generation failed
// if (showFilterForm && formData) {
//   console.log("showform");
  
//     const filterConfig = [
//       { field: 'person_titles', label: 'Person Titles', category: 'person' },
//       { field: 'person_seniorities', label: 'Person Seniorities', category: 'person' },
//       { field: 'organization_locations', label: 'Organization Locations', category: 'organization' },
//       { field: 'organization_num_employees_ranges', label: 'Employee Count Ranges', category: 'organization' },
//       { field: 'q_organization_keywords', label: 'Organization Keywords', category: 'organization' },
//       { field: 'email_status', label: 'Email Status', category: 'contact' },
//     ];

//     const availableFilters = filterConfig.filter(config => 
//       formData[config.field] && formData[config.field].length >= 0
//     );

//     const groupedFilters = availableFilters.reduce((acc, filter) => {
//       if (!acc[filter.category]) {
//         acc[filter.category] = [];
//       }
//       acc[filter.category].push(filter);
//       return acc;
//     }, {});

//     const categoryLabels = {
//       person: 'Person Filters',
//       organization: 'Organization Filters',
//       exclusion: 'Exclusion Filters',
//       contact: 'Contact Status Filters'
//     };

//     return (
//       <div className="min-h-screen bg-gray-50 p-3 sm:p-6">
//         <div className="max-w-4xl mx-auto">
//           <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
//               <div>
//                 <h1 className="text-lg sm:text-xl font-semibold text-gray-900">Edit Filter Configuration</h1>
//                 <p className="text-sm text-gray-600 mt-1">Customize your lead generation criteria</p>
//               </div>
//             </div>
            
//             {(curStatus == "Lead Generation" && subStatus === "No Leads Generated") &&
//               <div className='bg-yellow-200 mb-3 border-2 rounded-xl border-yellow-200 p-2 text-xs text-black'>
//                 <p>No Leads generated. Please try editing the filters </p>
//               </div>
//             }

//             {availableFilters.length === 0 ? (
//               <div className="text-center py-8">
//                 <p className="text-sm text-gray-500">No filter data available</p>
//               </div>
//             ) : (
//               <div className="space-y-8">
//                 {Object.entries(groupedFilters).map(([category, filters]) => (
//                   <div key={category}>
//                     <h3 className="text-md font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
//                       {categoryLabels[category]}
//                     </h3>
                    
//                     <div className="space-y-6">
//                       {filters.map((filter) => (                        
//                         <div key={filter.field} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
//                           <FilterSection
//                             field={filter.field}
//                             label={filter.label}
//                             values={formData[filter.field] || []}
//                             onRemoveItem={handleRemoveItem}
//                             onAddItem={handleAddItem}
//                           />
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}

//             <div className="mt-8 flex flex-col sm:flex-row gap-3">
//               <button
//                 onClick={handleUpdateFilters}
//                 disabled={saving}
//                 className="flex items-center text-sm justify-center px-6 py-2 bg-[#0056D2] text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 <Save className="h-4 w-4 mr-2" />
//                 {saving ? 'Generating Leads...' : 'Generate Leads'}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }
  
//   // Show leads table
//   return (
//     <div className={`min-h-screen bg-gray-50 p-3`}>
//       {/* Header */}
//       <div className="mb-3">
//         <div className='flex flex-col sm:flex-row sm:justify-between gap-2'>
//           <h1 className="text-sm text-black">Sales Leads Dashboard</h1>
//           <div className="flex items-center gap-4">
//             {selectedRows.size > 0 && (
//               <span className="text-xs text-blue-600 font-medium">
//                 {selectedRows.size} row(s) selected
//               </span>
//             )}
//             <h1 className='text-xs text-black'>Total Leads: {leads.length}</h1>
//           </div>
//         </div>
        
//         <div className="flex flex-col sm:flex-row gap-2 mb-3 mt-3">
//           {/* Search */}
//           <div className="relative flex-1">
//             <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 h-3 w-3" />
//             <input
//               type="text"
//               placeholder="Search leads..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full text-black pl-7 pr-3 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:border-[#0056D2] focus:ring-1 focus:ring-[#0056D2]"
//             />
//           </div>
         
//           {/* Filter */}
//           <div className="relative sm:w-48">
//             <Filter className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 h-3 w-3" />
//             <select
//               value={filterBy}
//               onChange={(e) => setFilterBy(e.target.value)}
//               className=" pl-7 text-black pr-6 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:border-[#0056D2] focus:ring-1 focus:ring-[#0056D2] bg-white"
//             >
//               <option value="all">All Leads</option>
//               <option value="with_email">With Email</option>
//               <option value="without_email">Without Email</option>
//             </select> 
//           </div>
//         </div>
//       </div>

//       {/* Action Buttons */}
//       {selectedRows.size > 0 && (
//         <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
//           <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
//             <div className="text-sm text-blue-700">
//               <span className="font-medium">{selectedRows.size}</span> lead(s) selected
//               {selectedLeadsWithEmails.length > 0 && (
//                 <span className="ml-2">• {selectedLeadsWithEmails.length} with emails</span>
//               )}
//               {selectedLeadsWithoutEmails.length > 0 && (
//                 <span className="ml-2">• {selectedLeadsWithoutEmails.length} without emails</span>
//               )}
//             </div>
            
//             <div className="flex gap-2">
//               {selectedLeadsWithoutEmails.length > 0 &&  curStatus == "Lead Generation" && (
//                 <button
//                   onClick={handleEmailEnrich}
//                   disabled={isEnrichingEmails}
//                   className="flex items-center px-3 py-1.5 bg-orange-500 text-white text-xs rounded hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   <Mail className="h-3 w-3 mr-1" />
//                   {isEnrichingEmails ? 'Getting Emails...' : 'Get Email'}
//                 </button>
//               )}
              
//               {selectedLeadsWithEmails.length > 0 && selectedLeadsWithoutEmails.length == 0 && curStatus == "Lead Generation" ?(
//                 <button
//                   onClick={handleSendCampaign}
//                   disabled={isSendingCampaign}
//                   className="flex items-center px-3 py-1.5 bg-green-500 text-white text-xs rounded hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   <Send className="h-3 w-3 mr-1" />
//                   {isSendingCampaign ? 'Sending...' : 'Send Campaign'}
//                 </button>
//               ):null}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Mobile Card View for small screens */}
//       <div className="block sm:hidden">
//         {filteredLeads.length === 0 ? (
//           <div className="bg-white rounded border p-4 text-center">
//             <p className="text-xs text-gray-500">No leads found matching your criteria</p>
//           </div>
//         ) : (
//           <div className="space-y-3 max-h-[70vh] overflow-y-auto">
//             {filteredLeads.map((lead, index) => (
//               <div 
//                 key={lead.id} 
//                 className={`bg-white border rounded-lg p-4 shadow-sm cursor-pointer transition-colors ${
//                   selectedRows.has(lead.id) ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'
//                 }`}
//                 onClick={() => handleRowSelect(lead.id,lead.email)}
//               >
//                 <div className="flex items-start justify-between mb-2">
//                   <div className="flex items-center">
//                     <input
//                       type="checkbox"
//                       disabled={curStatus !== "Lead Generation"}
//                       checked={selectedRows.has(lead.id)}
//                       onChange={() => handleRowSelect(lead.id,lead.email)}
//                       className="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                       onClick={(e) => e.stopPropagation()}
//                     />
//                     <div className="w-6 h-6 bg-[#0056D2] rounded-full flex items-center justify-center mr-2 flex-shrink-0">
//                       <User className="h-3 w-3 text-white" />
//                     </div>
//                     <div className="text-sm font-medium text-gray-900">
//                       {lead.first_name} {lead.last_name}
//                     </div>
//                   </div>
//                   {lead.linkedin_url && (
                    
//                     <a
//                       href={lead.linkedin_url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="inline-flex items-center px-2 py-1 border border-[#0056D2] text-[#0056D2] hover:bg-[#0056D2] hover:text-white text-xs rounded transition-colors"
//                       onClick={(e) => e.stopPropagation()}
//                     >
//                       <ExternalLink className="h-3 w-3 mr-1" />
//                       LinkedIn
//                     </a>

//                   )}
//                 </div>
                
//                 <div className="space-y-2 text-xs">
//                   {lead.title && (
//                     <div className="text-gray-700">{lead.title}</div>
//                   )}
                  
//                   {lead.organization_name && (
//                     <div className="flex items-center text-gray-700">
//                       <Building className="h-3 w-3 text-[#0056D2] mr-1 flex-shrink-0" />
//                       <span className="break-words">{lead.organization_name}</span>
//                     </div>
//                   )}
                  
//                   {(lead.city || lead.country) && (
//                     <div className="flex items-center text-gray-700">
//                       <MapPin className="h-3 w-3 text-[#0056D2] mr-1 flex-shrink-0" />
//                       <span>{lead.city}{lead.city && lead.country ? ', ' : ''}{lead.country}</span>
//                     </div>
//                   )}
                  
//                   <div className="flex items-center text-gray-700">
//                     <Mail className="h-3 w-3 text-[#0056D2] mr-1 flex-shrink-0" />
//                     {lead.email == "email_not_unlocked@domain.com" ? (
//                       <span className="text-orange-600 font-medium ">Get Email</span>
//                     ):lead.email == "email_not_found@domain.com" ? (
//                           <div className="flex items-center min-w-0">
//                             <span className="text-xs text-orange-600 font-medium w-[120px]">Email Not Found</span>
//                           </div>
//                         ) : (
//                                             <span className="break-all">{lead.email}</span>

//                     )}
//                   </div>
                  
//                   {lead.phone_number && (
//                     <div className="text-gray-700">Phone: {lead.phone_number}</div>
//                   )}
                  
//                   {lead.seniority && (
//                     <div>
//                       <span className="inline-flex px-2 py-1 text-xs font-medium rounded bg-blue-100 text-blue-800">
//                         {lead.seniority}
//                       </span>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Desktop Table View for larger screens */}
//       <div className="hidden sm:block">
//         {filteredLeads.length === 0 ? (
//           <div className="bg-white rounded border p-4 text-center">
//             <p className="text-xs text-gray-500">No leads found matching your criteria</p>
//           </div>
//         ) : (
//           <div className="bg-white rounded border overflow-hidden h-[75vh]">
//             <div className="overflow-auto h-full">
//               <table className="w-full">
//                 <thead className="bg-gray-50 border-b sticky top-0">
//                   <tr>
//                     <th className="px-3 py-2 text-left">
//                       <input
//                         type="checkbox"
//                       disabled={curStatus !== "Lead Generation"}
//                         checked={selectedRows.size === filteredLeads.length && filteredLeads.length > 0}
//                         onChange={handleSelectAll}
//                         className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                       />
//                     </th>
//                     <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
//                     <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
//                     <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Company</th>
//                     <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
//                     <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
//                     <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">Phone</th>
//                     <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Seniority</th>
//                     <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {filteredLeads.map((lead, index) => (
//                     <tr 
//                       key={lead.id} 
//                       className={`transition-colors cursor-pointer ${
//                         selectedRows.has(lead.id) 
//                           ? 'bg-blue-50 hover:bg-blue-100' 
//                           : 'hover:bg-gray-50'
//                       }`}
//                       onClick={() => handleRowSelect(lead.id,lead.email)}
//                     >
//                       <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
//                         <input
//                           type="checkbox"
//                           disabled={curStatus !== "Lead Generation"}
//                           checked={selectedRows.has(lead.id)}
//                           onChange={() => handleRowSelect(lead.id,lead.email)}
//                           className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                         />
//                       </td>
//                       <td className="px-3 py-2">
//                         <div className="flex items-center">
//                           <div className="w-6 h-6 bg-[#0056D2] rounded-full flex items-center justify-center mr-2 flex-shrink-0">
//                             <User className="h-3 w-3 text-white" />
//                           </div>
//                           <div className="text-xs font-medium text-gray-900 min-w-0">
//                             <div className="truncate">{lead.first_name} {lead.last_name}</div>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="px-3 py-2">
//                         <div className="text-xs text-gray-900 max-w-[150px] truncate" title={lead.title}>
//                           {lead.title || '-'}
//                         </div>
//                       </td>
//                       <td className="px-3 py-2">
//                         <div className="flex items-center min-w-0">
//                           <Building className="h-3 w-3 text-[#0056D2] mr-1 flex-shrink-0" />
//                           <div className="text-xs text-gray-900 truncate max-w-[150px]" title={lead.organization_name}>

//                             {lead.organization_name || '-'}
//                           </div>

//                         </div>
//                       </td>
//                       <td className="px-3 py-2">
//                         {(lead.city || lead.country) ? (
//                           <div className="flex items-center min-w-0">
//                             <MapPin className="h-3 w-3 text-[#0056D2] mr-1 flex-shrink-0" />
//                             <div className="text-xs text-gray-900 truncate max-w-[120px]">
//                               {lead.city}{lead.city && lead.country ? ', ' : ''}{lead.country}
//                             </div>
//                           </div>
//                         ) : (
//                           <span className="text-xs text-gray-400">-</span>
//                         )}
//                       </td>
//                       <td className="px-3 py-2">
//                         {lead.email == "email_not_unlocked@domain.com" ? (
                         
//                            <div className="flex items-center min-w-0">
//                             <Mail className="h-3 w-3 text-orange-500 mr-1 flex-shrink-0" />
//                             <span className="text-xs text-orange-600 font-medium w-[60px]">Get Email</span>
//                           </div>
//                         ):lead.email == "email_not_found@domain.com" ? (
//                           <div className="flex items-center min-w-0">
//                             <Mail className="h-3 w-3 text-orange-500 mr-1 flex-shrink-0" />
//                             <span className="text-xs text-orange-600 font-medium w-[120px]">Email Not Found</span>
//                           </div>
//                         ) : (
//                           <div className="flex items-center min-w-0">
//                             <Mail className="h-3 w-3 text-[#0056D2] mr-1 flex-shrink-0" />
//                             <div className="text-xs text-gray-900 truncate max-w-[150px]" title={lead.email}>
//                               {lead.email}
//                             </div>
//                           </div>
//                         )}
//                       </td>
//                       <td className="px-3 py-2 hidden lg:table-cell">
//                         <div className="text-xs text-gray-900">{lead.phone_number || '-'}</div>
//                       </td>
//                       <td className="px-3 py-2 hidden md:table-cell">
//                         {lead.seniority ? (
//                           <span className="inline-flex px-2 py-1 text-xs font-medium rounded bg-blue-100 text-blue-800">
//                             {lead.seniority}
//                           </span>
//                         ) : (
//                           <span className="text-xs text-gray-400">-</span>
//                         )}
//                       </td>
//                       <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
//                         {lead.linkedin_url && (
//                           <a
//                             href={lead.linkedin_url}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="inline-flex items-center px-2 py-1 border border-[#0056D2] text-[#0056D2] hover:bg-[#0056D2] hover:text-white text-xs rounded transition-colors"
//                           >
//                             <ExternalLink className="h-3 w-3 mr-1" />
//                             <span className="hidden sm:inline">LinkedIn</span>
//                           </a>
//                         )}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default LeadsDashboard;




"use client"
import React, { useState, useEffect, memo, useCallback } from 'react';
import { User, Mail, MapPin, Building, Calendar, ExternalLink, Download, Search, Filter, Plus, X, Save, Send, ChevronDown, Loader2 } from 'lucide-react';
import { axiosPublic } from '@/app/api/constant';
import axios from 'axios';
import Image from 'next/image';

const AutocompleteTagInput = memo(({ field, kind, placeholder, onAddItem, values }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  
  const [inputKey, setInputKey] = useState(0); 

  const fetchTags = useCallback(async (query) => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      
      const response = await axios.get(
        `http://localhost:8445/apollo/tags/search?q_tag_fuzzy_name=${query}&kind=${kind}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const selectedNames = new Set(
        typeof values[0] === 'object' && values[0] !== null
          ? values.map(v => v.name)
          : values
      );

      const filteredResults = (response.data?.tags || []).filter(tag => 
        !selectedNames.has(tag.display_name.trim())
      );

      setResults(filteredResults);
      setShowResults(filteredResults.length > 0);
    } catch (err) {
      console.error("Error fetching tags:", err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [kind, values]);

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchTags(searchTerm);
    }, 300); 

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm, fetchTags]);
  
  const handleSelectTag = (tag) => {
    const tagName = tag.display_name.trim();
    const tagId = tag.id;
    let itemToStore;

    if (field === 'q_organization_keywords') {
      itemToStore = { id: tagId, name: tagName };
    } else {
      itemToStore = tagName;
    }
    
    onAddItem(field, itemToStore);

    setSearchTerm('');
    setResults([]);
    setShowResults(false);
    setInputKey(prev => prev + 1); 
  };

  return (
    <div className="relative mt-3">
      <input
        key={inputKey} 
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setShowResults(results.length > 0)}
        onBlur={() => setTimeout(() => setShowResults(false), 200)} 
        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md 
                   focus:outline-none focus:border-[#0056D2] focus:ring-1 focus:ring-[#0056D2]"
      />
      {loading && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          <Loader2 className="h-4 w-4 animate-spin text-[#0056D2]" />
        </div>
      )}
      
      {showResults && results.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-48 overflow-y-auto">
          {results.map((tag) => (
            <div
              key={tag.id}
              className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
              onMouseDown={() => handleSelectTag(tag)} 
            >
              {tag.display_name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
});

const LeadsDashboard = ({execId, curStatus, subStatus, isOpen}) => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all');
  const [filterData, setFilterData] = useState(null);
  const [filterData1, setFilterData1] = useState(null);
const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showFilterForm, setShowFilterForm] = useState(false);
  const [formData, setFormData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [downloadFilter, setDownloadFilter] = useState('all');
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [isEnrichingEmails, setIsEnrichingEmails] = useState(false);
  const [isSendingCampaign, setIsSendingCampaign] = useState(false);

  useEffect(() => {
    if (curStatus === "Market Research" && subStatus === "Completed") {
      fetchFilterData();
    }
    else if (curStatus === "Lead Generation" && subStatus === "No Leads Generated") {
      fetchFilterData();
    }
    else if (curStatus === "Lead Generation" && subStatus === "Completed") {
      fetchLeads();
    }
    else if (curStatus !== "Market Research" && curStatus !== "Lead Generation") {
      fetchLeads();
    }
  }, [curStatus, subStatus, execId]);

  const handleProceed = async () => {
    const body = {
      projectPhase: true,
      execid: execId,
    }
    await axiosPublic.post('project/start-project', body, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
  }

    const retry = async () => {

    // const body = {
    //   status: "Market Research",
    //   sub_status: "Completed",
    // }

    // await axiosPublic.put(`project/project-status-update/${execId}`,body)
    if (showFilterForm) {
                fetchFilterData();

    }else{
      fetchLeads
    }

          setError(null)
  }

  const fetchLeads = async () => {
    setLoading(true);
    setShowFilterForm(false);
    await axiosPublic.get(`api/leads/execution/${execId}`)
    .then(res => {
      const leadsData = res.data.data;
      setLeads(leadsData);
  const preSelectedLeads = new Set(
        leadsData
          .filter(lead => Boolean(lead.status === true))
          .map(lead => lead.id)
      );
      
      setSelectedRows(preSelectedLeads);    })
    .catch(err => {
      setError(err.response?.data?.message || "Error while fetching leads data");
    })
    .finally(() => {
      setLoading(false);
    });
  };
  const getLeadsForDownload = () => {
    let leadsToDownload = leads;

    switch (downloadFilter) {
      case 'with_email':
        leadsToDownload = leads.filter(lead => lead.email);
        break;
      case 'without_email':
        leadsToDownload = leads.filter(lead => !lead.email);
        break;
      case 'email_sent':
        leadsToDownload = leads.filter(lead => lead.email_sent);
        break;
      case 'email_not_sent':
        leadsToDownload = leads.filter(lead => !lead.email_sent);
        break;
      case 'with_email_verified':
        leadsToDownload = leads.filter(lead => lead.email && lead.email_verified);
        break;
      default:
        leadsToDownload = leads;
    }

    return leadsToDownload;
  };

  const downloadCSV = () => {
    const leadsToDownload = getLeadsForDownload();

    if (leadsToDownload.length === 0) {
      alert('No leads to download with the selected filter');
      return;
    }

    // Define CSV headers
    const headers = [
      'First Name',
      'Last Name',
      'Title',
      'Company',
      'Email',
      'Phone',
      'City',
      'Country',
      'Seniority',
      'LinkedIn URL',
      'Email Sent',
      'Created At'
    ];

    // Convert leads to CSV rows
    const csvRows = leadsToDownload.map(lead => [
      lead.first_name || '',
      lead.last_name || '',
      lead.title || '',
      lead.organization_name || '',
      lead.email || '',
      lead.phone_number || '',
      lead.city || '',
      lead.country || '',
      lead.seniority || '',
      lead.linkedin_url || '',
      lead.email_sent ? 'Yes' : 'No',
      lead.created_at || ''
    ]);

    // Combine headers and rows
    const csvContent = [
      headers.join(','),
      ...csvRows.map(row => 
        row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')
      )
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `leads_${downloadFilter}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setShowDownloadModal(false);
  };

  const fetchFilterData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await axiosPublic.get(`project/campaign-filters?execution_id=${execId}`, {
      headers: {
        Authorization: `Bearer ${token}`, 
      },
    });

      const response1 = await axiosPublic.get(`/project/get-project-campaign-data/${execId}`, {
      headers: {
        Authorization: `Bearer ${token}`, 
      },
    }
      )


      setFilterData1(response1.data);
      setFilterData(response.data);
      
      if (response.data.filter || response1.data) {
        const filter = response.data.filter.prospect_research;
        const filter1 = response1.data;
        setFormData({
          person_titles: filter1.campaign_data.job_titles || [],
          person_seniorities: filter.person_seniorities || [],
          organization_locations: filter1.campaign_data.target_location || [],
          q_organization_keywords: filter1.campaign_data.target_industries || [], 
          email_status: filter.email_status || filter.email_status || [],
        });
      } else {
        setFormData({
         person_titles:  [],
          person_seniorities:  [],
          organization_locations:  [],
          q_organization_keywords: [],
          email_status:  [],
        });
      }
      setShowFilterForm(true);
    } catch (err) {
      setError(err.response?.data?.message || "Error while fetching filter data");
    } finally {
      setLoading(false);
    }
  };

  const fetchTagFilters = async()=>{
    try{
      const token = localStorage.getItem("token");
      const response = await axiosPublic.get(`/project/get-project-campaign-data/${execId}`, {
      headers: {
        Authorization: `Bearer ${token}`, 
      },
    }
      )

      csonsole.log("tag filters",response.data)
    }
    catch(error){

    }
  }


  useEffect(() => {

fetchTagFilters();
  },[])

  

  const handleRemoveItem = (field, item) => {
    setFormData(prev => {
      const currentValues = prev[field];

      const newValues = currentValues.filter(i => {
        if (typeof i === 'object' && i !== null) {
          return i.name !== item.name; 
        }
        return i !== item; 
      });

      return {
        ...prev,
        [field]: newValues
      };
    });
  };

  const handleAddItem = (field, newItem) => {
    setFormData(prev => {
      const currentValues = prev[field];

      if (typeof newItem === 'object' && newItem !== null) {
        const isAlreadySelected = currentValues.some(item => 
          typeof item === 'object' && item.name === newItem.name
        );

        if (!isAlreadySelected) {
          return {
            ...prev,
            [field]: [...currentValues, newItem]
          };
        }
      } else if (typeof newItem === 'string' && newItem.trim()) {
        if (!currentValues.includes(newItem.trim())) {
          return {
            ...prev,
            [field]: [...currentValues, newItem.trim()]
          };
        }
      }
      
      return prev; 
    });
  };

  // const handleUpdateFilters = async () => {
  //   setSaving(true);
  //   try {
  //     const data = {
  //       filter: {   
  //           ...filterData?.filter?.prospect_research,
  //           ...formData
  //       }
  //     }


  //     // console.log("filter data",data);
  //     const token = localStorage.getItem("token");
  //     const response = await axiosPublic.put(`project/update-campaign-filters?execution_id=${execId}`, data,{
  //     headers: {
  //       Authorization: `Bearer ${token}`, 
  //     },
  //   });


  //   const response1 = await axiosPublic.patch(`project/update-project-campaign-data/${execId}`, {
  //     campaign_data: {
  //       job_titles: formData.person_titles,
  //       target_location: formData.organization_locations,
  //       target_industries: formData.q_organization_keywords,
  //     }
  //   },{
  //     headers: {
  //       Authorization: `Bearer ${token}`, 
  //     },
  //   });


  //   clg("response1",response1)
      
  //     if (response.status === 200) {
  //       const jsonData = {
  //         apollo_lead_gen: true,
  //         projectPhase: true,
  //         execid: execId,
  //       }
  //       await axiosPublic.post(`project/start-project`, jsonData, {
  //       headers: {
  //         Authorization: `Bearer ${localStorage.getItem('token')}`,
  //       },
  //     });
        
  //       setShowFilterForm(false);
  //       setLoading(true);
  //       setTimeout(() => {
  //         setLoading(false);
  //       }, 2000);
  //     }
  //   } catch (err) {
  //     setError(err.response?.data?.message || "Error while updating filters");
  //   } finally {
  //     setSaving(false);
  //   }
  // };



  const handleUpdateFilters = async () => {
    setSaving(true);
    try {
      const data = {
        filter: {
            ...filterData?.filter?.prospect_research,
            ...formData
        }
      }

      const campaignData = {
        campaign_data: {
          job_titles: formData.person_titles,
          target_location: formData.organization_locations,
          target_industries: formData.q_organization_keywords,
        }
      };

      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };


      const response = await axiosPublic.put(
        `project/update-campaign-filters?execution_id=${execId}`,
        data,
        { headers }
      );

      const response1 = await axiosPublic.patch(
        `project/update-project-campaign-data/${execId}`,
        campaignData,
        { headers }
      );

      if (response.status === 200 && response1.status === 200) {

        const jsonData = {
          apollo_lead_gen: true,
          projectPhase: true,
          execid: execId,
        }

        await axiosPublic.post(`project/start-project`, jsonData, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });

        setShowFilterForm(false);
        setLoading(true);
        setTimeout(() => {
          setLoading(false);
        }, 2000);

      } else {
        console.log("One or more update APIs failed to return success status.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error while updating filters or starting project");
    } finally {
      setSaving(false);
    }
  };



  const handleRowSelect = (leadId,email) => {
    if (curStatus == "Lead Generation" && email !== "email_not_found@domain.com" ) {
         setSelectedRows(prev => {
      const newSet = new Set(prev);
      if (newSet.has(leadId)) {
        newSet.delete(leadId);
      } else {
        newSet.add(leadId);
      }
      return newSet;
    });
    }
 
  };

  const handleSelectAll = () => {
    if (selectedRows.size === filteredLeads.length ) {
      setSelectedRows(new Set(filteredLeads.map((lead) => {
        if (lead.email !== "email_not_found@domain.com") {
          return  lead.id
        }
        return null;
    }).filter(id => id !== null)));
    } else {
      setSelectedRows(new Set());
    }
  };


  const getSelectedLeadsData = () => {
    return leads.filter(lead => selectedRows.has(lead.id));
  };

  const selectedLeadsWithEmails = getSelectedLeadsData().filter(lead => lead.email!=="email_not_unlocked@domain.com" && lead.email!=="email_not_found@domain.com");
  const selectedLeadsWithoutEmails = getSelectedLeadsData().filter(lead => lead.email == "email_not_unlocked@domain.com"
);

  const handleEmailEnrich = async () => {
    const selectedLeadsData = getSelectedLeadsData();
    if (selectedLeadsData.length === 0) return;

    setIsEnrichingEmails(true);
    try {
      const leadsWithUpdatedStatus = selectedLeadsData.map(lead => ({
        ...lead,
        status: true
      }));

      const payload = {
        execution_id: execId,
        data: leadsWithUpdatedStatus
      };

      const response = await axios.post('http://localhost:8445/email-enrich-leads', payload);
      
      if (response.status === 200) {
        // Refresh leads after enrichment
        await fetchLeads();
        
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error while enriching emails");
    } finally {
      setIsEnrichingEmails(false);
    }
  };

const handleSendCampaign = async () => {
  const selectedLeadsData = getSelectedLeadsData();

  if (selectedLeadsData.length === 0 || selectedLeadsWithEmails.length === 0) return;

  const confirmed = window.confirm(
"Once you launch the campaign, lead selections and email access will be locked. Would you like to continue?"  );

  if (!confirmed) return; // Exit if user cancels

  setIsSendingCampaign(true);

  try {
    const leadsWithUpdatedStatus = selectedLeadsData.map((lead) => lead.id);

    const payload = {
      execution_id: execId,
      ids: leadsWithUpdatedStatus,
    };

    const response = await axiosPublic.put("api/activate-leads", payload);

    if (response.status === 200) {
      await axiosPublic.post("project/start-project", {
        projectPhase: true,
        execid: execId,
      }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      await fetchLeads();
    }
  } catch (err) {
    setError(err.response?.data?.message || "Error while sending campaign");
  } finally {
    setIsSendingCampaign(false);
  }
};


const AddDropDown = memo(({ field, onAddItem }) => {
  const [selectedItem, setSelectedItem] = useState('');
  const [value,setvalue]=useState([])
  const emaildropdown=["verified","unverified","likely to engage","unavailable"]
  const Seniorities=["owner","founder","c_suite","partner","vp","head","director","manager","senior","entry","intern"]

  useEffect(()=>{
  if (field == "email_status") {
    setvalue(emaildropdown)
  }else{
        setvalue(Seniorities)
  }
  },[field])


  const handleChange = (e) => {
    const selectedValue = e.target.value;
    setSelectedItem(selectedValue);
    if (selectedValue) {
      onAddItem(field, selectedValue);
    }
  };

  return (
   <div className="relative flex gap-2 mt-3">
  <select
    value={selectedItem}
    onChange={handleChange}
    className="appearance-none w-full px-4 py-2 text-sm bg-white border border-gray-300 rounded-md 
               focus:outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2] 
               shadow-sm pr-10 cursor-pointer transition duration-150 ease-in-out"
  >
    <option value="" disabled>
      Select an option
    </option>
    {value.map((val, i) => (
      <option key={i} value={val}>
        {val}
      </option>
    ))}
  </select>

  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
    <ChevronDown className="w-4 h-4 text-gray-500" />
  </div>
</div>

  );
});


const FilterSection = memo(({ field, label, values, onRemoveItem, onAddItem }) => {
  const isDropdown = field === "email_status" || field === "person_seniorities";
  const isAutocomplete = ["person_titles", "organization_locations", "q_organization_keywords"].includes(field);

  const apiKindMap = {
    person_titles: 'person_title',
    organization_locations: 'location',
    q_organization_keywords: 'linkedin_industry', // As requested for keywords
  };
  
  const formatItem = (item) => {
    return typeof item === 'object' && item !== null ? item.name : item;
  };
  
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium text-gray-900">{label}</h4>

      <div className="flex flex-wrap gap-2">
        {values.map((item, index) => (
          <div
            key={index}
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 
                       text-sm rounded-full border border-blue-200 hover:bg-blue-100 transition-colors"
          >
            <span className="text-xs">{formatItem(item)}</span>
            <button
              onClick={() => onRemoveItem(field, item)} 
              className="text-blue-500 hover:text-blue-700 ml-1"
              title="Remove filter"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>

      {isDropdown ? (
        <AddDropDown field={field} value={values} onAddItem={onAddItem} />
      ) : isAutocomplete ? (      
        <AutocompleteTagInput 
          field={field} 
          kind={apiKindMap[field]}
          placeholder={`Search and Enter to add ${label.toLowerCase()}`} 
          onAddItem={onAddItem}
          values={values}
        />
      ) : (
        <div className="flex gap-2 mt-3">
          <input
            type="text"
            placeholder={`Add ${label.toLowerCase()}`}
            className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md 
                       focus:outline-none focus:border-[#0056D2] focus:ring-1 focus:ring-[#0056D2]"
            disabled 
          />
          <button
            disabled
            className="px-3 py-2 bg-gray-400 text-white rounded-md text-sm cursor-not-allowed"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
});

  const filteredLeads = leads.filter(lead => {
    const matchesSearch =
      lead.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.organization_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterBy === 'all' ||
      (filterBy === 'with_email' && lead.email!=="email_not_unlocked@domain.com" && lead.email!=="email_not_found@domain.com") ||
      (filterBy === 'without_email' && (lead.email === "email_not_unlocked@domain.com" || lead.email === "email_not_found@domain.com")) 

    return matchesSearch && matchesFilter;
  });

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (curStatus === "Market Research" && subStatus !== "Completed") {
    return (
      <div className="min-h-[50vh] bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center p-6 sm:p-8 bg-white rounded-lg shadow-sm max-w-md w-full">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0056D2] mx-auto mb-4"></div>
          <p className="text-sm text-black">Please wait while we conduct market research...</p>
        </div>
      </div>
    );
  }

  if (curStatus === "Lead Generation" && subStatus === "In Progress") {
    return (
      <div className="min-h-[50vh] bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center p-6 sm:p-8 bg-white rounded-lg shadow-sm max-w-md w-full">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0056D2] mx-auto mb-4"></div>
          <p className="text-sm text-black">Generating leads based on your filters...</p>
          <p className="text-xs text-gray-500 mt-2">This may take a few minutes</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-[50vh] bg-white flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0056D2] mx-auto"></div>
          <p className="text-sm text-black mt-2">
            {showFilterForm ? "Loading filter configuration..." : "Loading leads..."}
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    console.log(error);
    
    return (
      <div className="min-h-[50vh] bg-white flex items-center justify-center p-4">
        <div className="text-center max-w-md w-full">
          <p className="text-sm text-red-500 mb-4">Error: {error}</p>
          <button
            // onClick={showFilterForm ? fetchFilterData : fetchLeads}
                        onClick={retry}

            className="px-4 py-2 bg-[#0056D2] text-white text-sm rounded hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }


if (showFilterForm) {
  console.log("hi",showFilterForm);
  
}
if (showFilterForm && formData) {
  console.log("showform");
  
    const filterConfig = [
      { field: 'person_titles', label: 'Person Titles', category: 'person' },
      { field: 'person_seniorities', label: 'Person Seniorities', category: 'person' },
      { field: 'organization_locations', label: 'Organization Locations', category: 'organization' },
      { field: 'organization_num_employees_ranges', label: 'Employee Count Ranges', category: 'organization' },
      { field: 'q_organization_keywords', label: 'Organization Keywords', category: 'organization' },
      { field: 'email_status', label: 'Email Status', category: 'contact' },
    ];

    const availableFilters = filterConfig.filter(config => 
      Array.isArray(formData[config.field]) 
    );

    const groupedFilters = availableFilters.reduce((acc, filter) => {
      if (!acc[filter.category]) {
        acc[filter.category] = [];
      }
      acc[filter.category].push(filter);
      return acc;
    }, {});

    const categoryLabels = {
      person: 'Person Filters',
      organization: 'Organization Filters',
      exclusion: 'Exclusion Filters',
      contact: 'Contact Status Filters'
    };

    return (
      <div className="min-h-screen bg-gray-50 p-3 sm:p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
              <div>
                <h1 className="text-lg sm:text-xl font-semibold text-gray-900">Edit Filter Configuration</h1>
                <p className="text-sm text-gray-600 mt-1">Customize your lead generation criteria</p>
              </div>
            </div>
            
            {(curStatus == "Lead Generation" && subStatus === "No Leads Generated") &&
              <div className='bg-yellow-200 mb-3 border-2 rounded-xl border-yellow-200 p-2 text-xs text-black'>
                <p>No Leads generated. Please try editing the filters </p>
              </div>
            }

            {availableFilters.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-gray-500">No filter data available</p>
              </div>
            ) : (
              <div className="space-y-8">
                {Object.entries(groupedFilters).map(([category, filters]) => (
                  <div key={category}>
                    <h3 className="text-md font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                      {categoryLabels[category]}
                    </h3>
                    
                    <div className="space-y-6">
                      {filters.map((filter) => (                        
                        <div key={filter.field} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                          <FilterSection
                            field={filter.field}
                            label={filter.label}
                            values={formData[filter.field] || []}
                            onRemoveItem={handleRemoveItem}
                            onAddItem={handleAddItem}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleUpdateFilters}
                disabled={saving}
                className="flex items-center text-sm justify-center px-6 py-2 bg-[#0056D2] text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="h-4 w-4 mr-2" />
                {saving ? 'Generating Leads...' : 'Generate Leads'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // Show leads table
  return (
    <div className={`min-h-screen bg-gray-50 p-3`}>
      {/* Header */}
      <div className="mb-3">
        <div className='flex flex-col sm:flex-row sm:justify-between gap-2'>
          <h1 className="text-sm text-black">Sales Leads Dashboard</h1>
          <div className="flex items-center gap-4">
            {selectedRows.size > 0 && (
              <span className="text-xs text-blue-600 font-medium">
                {selectedRows.size} row(s) selected
              </span>
            )}
            <h1 className='text-xs text-black'>Total Leads: {leads.length}</h1>
             <button
                          onClick={() => setShowDownloadModal(true)}
                          className="flex items-center gap-1.5 px-4 py-2 bg-[#0056D2] text-white text-xs font-medium rounded hover:bg-blue-700 transition-colors shadow-sm"
                        >
                          <Download className="h-4 w-4" />
                          Download
                        </button>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 mb-3 mt-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 h-3 w-3" />
            <input
              type="text"
              placeholder="Search leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-black pl-7 pr-3 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:border-[#0056D2] focus:ring-1 focus:ring-[#0056D2]"
            />
          </div>
         
          {/* Filter */}
          <div className="relative sm:w-48">
            <Filter className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 h-3 w-3" />
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
              className=" pl-7 text-black pr-6 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:border-[#0056D2] focus:ring-1 focus:ring-[#0056D2] bg-white"
            >
              <option value="all">All Leads</option>
              <option value="with_email">With Email</option>
              <option value="without_email">Without Email</option>
            </select> 
          </div>
        </div>
      </div>
      {/* Download Modal */}
      {showDownloadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-md mx-3">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-sm font-semibold text-black">Download Leads</h2>
              <button
                onClick={() => setShowDownloadModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-medium text-gray-700 mb-2">
                Filter by Email Status:
              </label>
              <select
                value={downloadFilter}
                onChange={(e) => setDownloadFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-xs focus:outline-none focus:border-[#0056D2] focus:ring-1 focus:ring-[#0056D2] text-black"
              >
                <option value="all">All Leads ({leads.length})</option>
                <option value="with_email">
                  With Email ({leads.filter(l => l.email).length})
                </option>
                <option value="without_email">
                  Without Email ({leads.filter(l => !l.email).length})
                </option>
                
              </select>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded p-2 mb-4">
              <p className="text-xs text-blue-800">
                <strong>Note:</strong> {getLeadsForDownload().length} leads will be downloaded based on your selection.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowDownloadModal(false)}
                className="flex-1 px-3 py-2 border border-gray-300 text-gray-700 text-xs rounded hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={downloadCSV}
                className="flex-1 px-3 py-2 bg-[#0056D2] text-white text-xs rounded hover:bg-blue-700 transition-colors flex items-center justify-center gap-1"
              >
                <Download className="h-3 w-3" />
                Download CSV
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Action Buttons */}
      {selectedRows.size > 0 && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="text-sm text-blue-700">
              <span className="font-medium">{selectedRows.size}</span> lead(s) selected
              {selectedLeadsWithEmails.length > 0 && (
                <span className="ml-2">• {selectedLeadsWithEmails.length} with emails</span>
              )}
              {selectedLeadsWithoutEmails.length > 0 && (
                <span className="ml-2">• {selectedLeadsWithoutEmails.length} without emails</span>
              )}
            </div>
            
            <div className="flex gap-2">
              {selectedLeadsWithoutEmails.length > 0 &&  curStatus == "Lead Generation" && (
                <button
                  onClick={handleEmailEnrich}
                  disabled={isEnrichingEmails}
                  className="flex items-center px-3 py-1.5 bg-orange-500 text-white text-xs rounded hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Mail className="h-3 w-3 mr-1" />
                  {isEnrichingEmails ? 'Getting Emails...' : 'Get Email'}
                </button>
              )}
              
              {selectedLeadsWithEmails.length > 0 && selectedLeadsWithoutEmails.length == 0 && curStatus == "Lead Generation" ?(
                <button
                  onClick={handleSendCampaign}
                  disabled={isSendingCampaign}
                  className="flex items-center px-3 py-1.5 bg-green-500 text-white text-xs rounded hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-3 w-3 mr-1" />
                  {isSendingCampaign ? 'Sending...' : 'Send Campaign'}
                </button>
              ):null}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Card View for small screens */}
      <div className="block sm:hidden">
        {filteredLeads.length === 0 ? (
          <div className="bg-white rounded border p-4 text-center">
            <p className="text-xs text-gray-500">No leads found matching your criteria</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[70vh] overflow-y-auto">
            {filteredLeads.map((lead, index) => (
              <div 
                key={lead.id} 
                className={`bg-white border rounded-lg p-4 shadow-sm cursor-pointer transition-colors ${
                  selectedRows.has(lead.id) ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'
                }`}
                onClick={() => handleRowSelect(lead.id,lead.email)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      disabled={curStatus !== "Lead Generation"}
                      checked={selectedRows.has(lead.id)}
                      onChange={() => handleRowSelect(lead.id,lead.email)}
                      className="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      onClick={(e) => e.stopPropagation()}
                    />
                    <div className="w-6 h-6 bg-[#0056D2] rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                      <User className="h-3 w-3 text-white" />
                    </div>
                    <div className="text-sm font-medium text-gray-900">
                      {lead.first_name} {lead.last_name}
                    </div>
                  </div>
                  {lead.linkedin_url && (
                    
                    <a
                      href={lead.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-2 py-1 border border-[#0056D2] text-[#0056D2] hover:bg-[#0056D2] hover:text-white text-xs rounded transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="h-3 w-3 mr-1" />
                      LinkedIn
                    </a>

                  )}
                </div>
                
                <div className="space-y-2 text-xs">
                  {lead.title && (
                    <div className="text-gray-700">{lead.title}</div>
                  )}
                  
                  {lead.organization_name && (
                    <div className="flex items-center text-gray-700">
                      <Building className="h-3 w-3 text-[#0056D2] mr-1 flex-shrink-0" />
                      <span className="break-words">{lead.organization_name}</span>
                    </div>
                  )}
                  
                  {(lead.city || lead.country) && (
                    <div className="flex items-center text-gray-700">
                      <MapPin className="h-3 w-3 text-[#0056D2] mr-1 flex-shrink-0" />
                      <span>{lead.city}{lead.city && lead.country ? ', ' : ''}{lead.country}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center text-gray-700">
                    <Mail className="h-3 w-3 text-[#0056D2] mr-1 flex-shrink-0" />
                    {lead.email == "email_not_unlocked@domain.com" ? (
                      <span className="text-orange-600 font-medium ">Get Email</span>
                    ):lead.email == "email_not_found@domain.com" ? (
                          <div className="flex items-center min-w-0">
                            <span className="text-xs text-orange-600 font-medium w-[120px]">Email Not Found</span>
                          </div>
                        ) : (
                                            <span className="break-all">{lead.email}</span>

                    )}
                  </div>
                  
                  {lead.phone_number && (
                    <div className="text-gray-700">Phone: {lead.phone_number}</div>
                  )}
                  
                  {lead.seniority && (
                    <div>
                      <span className="inline-flex px-2 py-1 text-xs font-medium rounded bg-blue-100 text-blue-800">
                        {lead.seniority}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Desktop Table View for larger screens */}
      <div className="hidden sm:block">
        {filteredLeads.length === 0 ? (
          <div className="bg-white rounded border p-4 text-center">
            <p className="text-xs text-gray-500">No leads found matching your criteria</p>
          </div>
        ) : (
          <div className="bg-white rounded border overflow-hidden h-[75vh]">
            <div className="overflow-auto h-full">
              <table className="w-full">
                <thead className="bg-gray-50 border-b sticky top-0">
                  <tr>
                    <th className="px-3 py-2 text-left">
                      <input
                        type="checkbox"
                      disabled={curStatus !== "Lead Generation"}
                        checked={selectedRows.size === filteredLeads.length && filteredLeads.length > 0}
                        onChange={handleSelectAll}
                        className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                    </th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Company</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">Phone</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Seniority</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredLeads.map((lead, index) => (
                    <tr 
                      key={lead.id} 
                      className={`transition-colors cursor-pointer ${
                        selectedRows.has(lead.id) 
                          ? 'bg-blue-50 hover:bg-blue-100' 
                          : 'hover:bg-gray-50'
                      }`}
                      onClick={() => handleRowSelect(lead.id,lead.email)}
                    >
                      <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          disabled={curStatus !== "Lead Generation"}
                          checked={selectedRows.has(lead.id)}
                          onChange={() => handleRowSelect(lead.id,lead.email)}
                          className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <div className="flex items-center">
                          <div className="w-6 h-6 bg-[#0056D2] rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                            <User className="h-3 w-3 text-white" />
                          </div>
                          <div className="text-xs font-medium text-gray-900 min-w-0">
                            <div className="truncate">{lead.first_name} {lead.last_name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <div className="text-xs text-gray-900 max-w-[150px] truncate" title={lead.title}>
                          {lead.title || '-'}
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <div className="flex items-center min-w-0">
                          <Building className="h-3 w-3 text-[#0056D2] mr-1 flex-shrink-0" />
                          <div className="text-xs text-gray-900 truncate max-w-[150px]" title={lead.organization_name}>

                            {lead.organization_name || '-'}
                          </div>

                        </div>
                      </td>
                      <td className="px-3 py-2">
                        {(lead.city || lead.country) ? (
                          <div className="flex items-center min-w-0">
                            <MapPin className="h-3 w-3 text-[#0056D2] mr-1 flex-shrink-0" />
                            <div className="text-xs text-gray-900 truncate max-w-[120px]">
                              {lead.city}{lead.city && lead.country ? ', ' : ''}{lead.country}
                            </div>
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-3 py-2">
                        {lead.email == "email_not_unlocked@domain.com" ? (
                         
                           <div className="flex items-center min-w-0">
                            <Mail className="h-3 w-3 text-orange-500 mr-1 flex-shrink-0" />
                            <span className="text-xs text-orange-600 font-medium w-[60px]">Get Email</span>
                          </div>
                        ):lead.email == "email_not_found@domain.com" ? (
                          <div className="flex items-center min-w-0">
                            <Mail className="h-3 w-3 text-orange-500 mr-1 flex-shrink-0" />
                            <span className="text-xs text-orange-600 font-medium w-[120px]">Email Not Found</span>
                          </div>
                        ) : (
                          <div className="flex items-center min-w-0">
                            <Mail className="h-3 w-3 text-[#0056D2] mr-1 flex-shrink-0" />
                            <div className="text-xs text-gray-900 truncate max-w-[150px]" title={lead.email}>
                              {lead.email}
                            </div>
                          </div>
                        )}
                      </td>
                      <td className="px-3 py-2 hidden lg:table-cell">
                        <div className="text-xs text-gray-900">{lead.phone_number || '-'}</div>
                      </td>
                      <td className="px-3 py-2 hidden md:table-cell">
                        {lead.seniority ? (
                          <span className="inline-flex px-2 py-1 text-xs font-medium rounded bg-blue-100 text-blue-800">
                            {lead.seniority}
                          </span>
                        ) : (
                          <span className="text-xs text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
                        {lead.linkedin_url && (
                          <a
                            href={lead.linkedin_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-2 py-1 border border-[#0056D2] text-[#0056D2] hover:bg-[#0056D2] hover:text-white text-xs rounded transition-colors"
                          >
                            <ExternalLink className="h-3 w-3 mr-1" />
                            <span className="hidden sm:inline">LinkedIn</span>
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadsDashboard;