
// "use client"
// import React, { useState, useEffect } from 'react';
// import { Edit3, Settings, Mail, Target, Calendar, Activity, Play, Pause, Square, X, Clock, CheckCircle, AlertCircle } from 'lucide-react';
// import { axiosPublic } from '@/app/api/constant';
// import { toast } from 'react-toastify';
// import FeedBackForm from '../forms/FeedBackForm';
// import ReactQuill from 'react-quill';
// import 'react-quill/dist/quill.snow.css';

// // Confirmation Popup Component
// const ConfirmationPopup = ({ isOpen, onClose, campaignId, handleClick }) => {

//   const [selectedDate, setSelectedDate] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [apiResponse, setApiResponse] = useState(null);
//   const [showResponse, setShowResponse] = useState(false);



//   const callAPI = async () => {

//     const NoOfdate = Math.floor((new Date(selectedDate) - new Date()) / (1000 * 60 * 60 * 24) + 1);
//     const json = {
//       "campaign_id": campaignId,
//       "start_in_days": NoOfdate
//     }
//     // Simulate API delay
//     const response = await axiosPublic.post('v1/propose-modified-dates', json);
//     return response.data;
//   };

//   const handleSubmit = async () => {
//     if (!selectedDate) return;

//     setIsLoading(true);
//     try {
//       const response = await callAPI(selectedDate);
//       setApiResponse(response);
//       setShowResponse(true);
//     } catch (error) {
//       console.error('API call failed:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };


//   const handleConfirmDates = () => {
//     debugger;
//     handleClick(apiResponse);

//   }

//   const handleClose = () => {
//     onClose();
//     setShowResponse(false);
//     setApiResponse(null);
//     setSelectedDate('');
//     setIsLoading(false);
//   };




//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   const DateArrow = () => (
//     <div className="flex items-center mx-2">
//       <div className="w-8 h-0.5 bg-blue-400"></div>
//       <div className="w-0 h-0 border-l-4 border-l-blue-400 border-t-2 border-b-2 border-t-transparent border-b-transparent"></div>
//     </div>
//   );


//   if (!isOpen) return null;

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//         <div className="bg-white rounded-2xl p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto shadow-2xl">
//           {/* Header */}
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
//               <Calendar className="w-6 h-6 text-blue-600" />
//               {showResponse ? 'Campaign Schedule Updated' : 'Select Campaign Date'}
//             </h2>
//             <button
//               onClick={handleClose}
//               className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
//             >
//               <X className="w-6 h-6 text-gray-500" />
//             </button>
//           </div>

//           {/* Date Selection Form */}
//           {!showResponse && (
//             <div className="space-y-6">
//               <div className="space-y-3">
//                 <label className="block text-sm font-medium text-gray-700">
//                   Campaign Start Date
//                 </label>
//                 <input
//                   type="date"
//                   value={selectedDate}
//                   onChange={(e) => setSelectedDate(e.target.value)}
//                   min={new Date().toISOString().split('T')[0]}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
//                   disabled={isLoading}
//                 />
//               </div>

//               <div className="flex gap-3 pt-4">
//                 <button
//                   onClick={handleSubmit}
//                   disabled={!selectedDate || isLoading}
//                   className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 font-medium flex items-center justify-center gap-2"
//                 >
//                   {isLoading ? (
//                     <>
//                       <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                       Processing...
//                     </>
//                   ) : (
//                     <>
//                       <Clock className="w-5 h-5" />
//                       Submit Date
//                     </>
//                   )}
//                 </button>
//                 <button
//                   onClick={handleClose}
//                   disabled={isLoading}
//                   className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 disabled:bg-gray-100 transition-colors duration-200 font-medium"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* API Response Display */}
//           {showResponse && apiResponse && (
//             <div className="space-y-6">
//               {/* Success Message */}
//               <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
//                 <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
//                 <div>
//                   <h3 className="font-medium text-green-800">Campaign Schedule Updated Successfully</h3>
//                   <p className="text-sm text-green-600 mt-1">
//                     Campaign ID: {apiResponse.campaign_id} | {apiResponse.pending_items_count} items pending
//                   </p>
//                 </div>
//               </div>

//               {/* Overall Schedule */}
//               <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
//                 <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center gap-2">
//                   <Calendar className="w-5 h-5" />
//                   Overall Campaign Schedule
//                 </h3>
//                 <div className="flex items-center justify-between bg-white rounded-lg p-4">
//                   <div className="text-center">
//                     <p className="text-sm text-gray-600 mb-1">Previous Schedule</p>
//                     <p className="font-medium text-gray-800">
//                       {formatDate(apiResponse.proposed_dates.schedule.old_start_date)} - {formatDate(apiResponse.proposed_dates.schedule.old_end_date)}
//                     </p>
//                   </div>
//                   <DateArrow />
//                   <div className="text-center">
//                     <p className="text-sm text-gray-600 mb-1">New Schedule</p>
//                     <p className="font-medium text-blue-800">
//                       {formatDate(apiResponse.proposed_dates.schedule.new_start_date)} - {formatDate(apiResponse.proposed_dates.schedule.new_end_date)}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Phases */}
//               <div className="space-y-4">
//                 <h3 className="text-lg font-semibold text-gray-800">Phase Updates</h3>
//                 {apiResponse.proposed_dates.phases.map((phase, index) => (
//                   <div key={phase.phase_id} className="border border-gray-200 rounded-lg p-6">
//                     <h4 className="font-semibold text-gray-800 mb-4 capitalize">
//                       {phase.phase_id.replace('_', ' ')}
//                     </h4>

//                     {/* Phase Schedule */}
//                     <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4 mb-4">
//                       <div className="text-center">
//                         <p className="text-sm text-gray-600 mb-1">Previous</p>
//                         <p className="font-medium text-gray-800">
//                           {formatDate(phase.old_start_date)} - {formatDate(phase.old_end_date)}
//                         </p>
//                       </div>
//                       <DateArrow />
//                       <div className="text-center">
//                         <p className="text-sm text-gray-600 mb-1">New</p>
//                         <p className="font-medium text-blue-800">
//                           {formatDate(phase.new_start_date)} - {formatDate(phase.new_end_date)}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Sequences */}
//                     {phase.sequences && phase.sequences.length > 0 && (
//                       <div className="space-y-3">
//                         <h5 className="font-medium text-gray-700">Sequences:</h5>
//                         {phase.sequences.map((sequence) => (
//                           <div key={sequence.sequence_id} className="bg-white border border-gray-100 rounded-lg p-4">
//                             <p className="text-sm font-medium text-gray-800 mb-3 capitalize">
//                               {sequence.sequence_id.replace('_', ' ')}
//                             </p>
//                             <div className="flex items-center justify-between">
//                               <div className="text-center">
//                                 <p className="text-xs text-gray-600 mb-1">Previous</p>
//                                 <p className="text-sm font-medium text-gray-800">
//                                   {formatDate(sequence.old_start_date)} - {formatDate(sequence.old_end_date)}
//                                 </p>
//                               </div>
//                               <div className="flex items-center mx-2">
//                                 <div className="w-6 h-0.5 bg-gray-400"></div>
//                                 <div className="w-0 h-0 border-l-3 border-l-gray-400 border-t-1.5 border-b-1.5 border-t-transparent border-b-transparent"></div>
//                               </div>
//                               <div className="text-center">
//                                 <p className="text-xs text-gray-600 mb-1">New</p>
//                                 <p className="text-sm font-medium text-blue-800">
//                                   {formatDate(sequence.new_start_date)} - {formatDate(sequence.new_end_date)}
//                                 </p>
//                               </div>
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </div>

//               {/* Confirmation Button */}
//               <div className="pt-6 border-t border-gray-200">
//                 <button
//                   onClick={handleConfirmDates}
//                   className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium flex items-center justify-center gap-2"
//                 >
//                   <CheckCircle className="w-5 h-5" />
//                   Confirm Changes
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// const EmailCampaignSettings = ({ execId, curStatus, subStatus }) => {
//   const [isEditing, setIsEditing] = useState(false);
//   const [editingEmailBody, setEditingEmailBody] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [campaignData, setCampaignData] = useState(null);
//   const [data, setdata] = useState(null);
//   const [isPaused, setIsPaused] = useState(false);
//   const [popup, setPopup] = useState({ isOpen: false, message: '', title: '' });

//   const [originalData, setOriginalData] = useState(null);

//   const allDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

//   const [feedback, setFeedback] = useState(false);


//   const handleClose = () => setFeedback(false);

//   const handleSkip = () => {
//     handleClose();
//   };

//   const handleSubmit = (data) => {
//     handleClose();
//   };



//   useEffect(() => {
//     fetchCampaignData();
//   }, [curStatus]);




//   const [validationErrors, setValidationErrors] = useState({});
//   const [validationWarnings, setValidationWarnings] = useState({});

//   const validateSchedule = () => {
//     const errors = {};
//     const warnings = {};
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);

//     if (!campaignData?.schedule) {
//       errors.general = "Schedule configuration is missing";
//       return { errors, warnings };
//     }

//     const { start_date, end_date, sending_window } = campaignData.schedule;

//     // Check if dates are valid
//     if (!start_date) {
//       errors.start_date = "Start date is required";
//     }

//     if (!end_date) {
//       errors.end_date = "End date is required";
//     }

//     if (start_date && end_date) {
//       const startDate = new Date(start_date);
//       const endDate = new Date(end_date);

//       if (startDate < today) {
//         errors.start_date = "Start date cannot be in the past";
//       }

//       if (endDate < startDate) {
//         errors.end_date = "End date cannot be before start date";
//       }
//     }

//     if (!sending_window?.days || sending_window.days.length === 0) {
//       errors.sending_days = "At least one sending day must be selected";
//     } else {
//       const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
//       const todayName = dayNames[today.getDay()];

//       if (sending_window.days.includes(todayName)) {
//         if (sending_window.time_range && sending_window.time_range.length === 2) {
//           const now = new Date();
//           const currentTime = now.getHours() * 60 + now.getMinutes();
//           const [toHour, toMinute] = sending_window.time_range[1].split(':').map(Number);
//           const toTime = toHour * 60 + toMinute;

//           if (currentTime > toTime) {
//             warnings.sending_time = "Today's sending window has already passed. Campaign will start tomorrow.";
//           }
//         }
//       } else {
//         warnings.sending_days = "Today is not a selected sending day. Campaign will start on the next available sending day.";
//       }
//     }

//     return { errors, warnings };
//   };


//   const handleStartCampagn = async () => {
//     const { errors, warnings } = validateSchedule();

//     setValidationErrors(errors);
//     setValidationWarnings(warnings);

//     if (Object.keys(errors).length > 0) {
//       return;
//     }

//     if (Object.keys(warnings).length > 0) {
//       console.log("Campaign start warnings:", warnings);
//     }

//     const json = {
//       "campaign_id": data.campaign_id,
//       "execution_id": execId,
//       "client_id": data.client_id,
//       "created_by": data.created_by
//     };

//     await axiosPublic.post(`v1/start-campaign`, json)
//       .then(res => {
//         if (res.status === 200) {
//           toast.success("Campaign started successfully");
//           try {
//             axiosPublic.get('/feedback/validate-feedback', {
//               headers: {
//                 Authorization: `Bearer ${localStorage.getItem('token')}`
//               }
//             })
//               .then(res => {
//                 if (res.data.success === true) {
//                   setFeedback(true);
//                 }
//                 else {
//                   console.log("already exist")
//                   setFeedback(false);
//                 }
//               })
//           }
//           catch (error) {
//             console.log("Error" + error);
//           }

//         }
//       })
//       .catch(err => {
//         toast.error("Error while starting campaign");
//       })

//     // setFeedback(true);
//     console.log(json);
//   }

//   const handleStopCampaign = async () => {
//     try {
//       const json = {
//         "campaign_id": data.campaign_id,
//       };

//       await axiosPublic.post(`v1/stop-campaign`, json)
//         .then(res => {
//           if (res.status === 200) {
//             toast.success("Campaign stopped successfully");
//           }
//         })
//         .catch(err => {
//           toast.error("Error while stopping campaign");
//         });
//     } catch (error) {
//       toast.error("Error while stopping campaign");
//     }
//   };

//   const handlePauseCampaign = async () => {
//     try {
//       const json = {
//         "campaign_id": data.campaign_id,
//       };

//       await axiosPublic.post(`v1/pause-campaign`, json)
//         .then(res => {
//           if (res.status === 200) {
//             setIsPaused(true);
//             toast.success("Campaign paused successfully");
//           }
//         })
//         .catch(err => {
//           toast.error("Error while pausing campaign");
//         });
//     } catch (error) {
//       toast.error("Error while pausing campaign");
//     }
//   };


//   const handleModifiedDates = async () => {
//     setPopup({ isOpen: true, message: '', title: '' });
//   }

//   const handleResumeCampaign = async (dates) => {
//     const { errors, warnings } = validateSchedule();

//     setValidationErrors(errors);
//     setValidationWarnings(warnings);

//     if (Object.keys(errors).length > 0) {
//       return;
//     }

//     if (Object.keys(warnings).length > 0) {
//       console.log("Campaign start warnings:", warnings);
//     }
//     try {
//       const json = {
//         "campaign_id": data.campaign_id,
//         "execution_id": execId,
//         "client_id": data.client_id,
//       };
//       await axiosPublic.post(`v1/update-dates`, dates)
//         .then(res => {
//           if (res.status === 200) {
//             axiosPublic.post(`v1/resume-campaign`, json)
//               .then(res => {
//                 if (res.status === 200) {
//                   toast.success("Campaign resumed successfully");
//                   setPopup({ isOpen: false, message: '', title: '' })
//                 }
//               })
//               .catch(err => {
//                 toast.error("Error while resuming campaign");
//               });
//           }
//         })
//         .catch(err => {
//           toast.error("Error while updating campaign dates");
//         }
//         );


//     } catch (error) {
//       toast.error("Error while resuming campaign");
//     }
//   };
//   const fetchCampaignData = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(`http://localhost:4005/campaigns/getbyid?execution_id=${execId}`);
//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
//       const apiResult = await response.json();
//       const data = apiResult.data;

//       // Store the complete original data including all fields
//       setOriginalData(apiResult.data); // Add this state variable
//       setdata(apiResult.data);

//       const audience = (data.targetAudience && data.targetAudience[0]) ? data.targetAudience[0] : {};
//       const types = {};
//       (data.campaignTypes || []).forEach(t => {
//         types[t.campaign_type] = {
//           ...t,
//           enabled: !!t.is_active,
//           label: t.campaign_type
//         };
//       });

//       const tracking = (data.tracking && data.tracking[0]) ? {
//         open_tracking: data.tracking[0].open_tracking,
//         click_tracking: data.tracking[0].click_tracking,
//         intent_classification: data.tracking[0].intent_classification,
//         reply_classification: data.tracking[0].reply_tracking,
//         bounce_tracking: data.tracking[0].bounce_tracking,
//       } : {};

//       const scheduleObj = (data.schedules && data.schedules[0]) ? {
//         start_date: data.schedules[0].start_date,
//         end_date: data.schedules[0].end_date,
//         sending_window: {
//           days: data.schedules[0].sending_window_days || [],
//           time_range: (data.schedules[0].sending_window_time_range
//             ? data.schedules[0].sending_window_time_range.split('-')
//             : ["09:00", "17:00"]
//           )
//         },
//         daily_send_limit: data.schedules[0].daily_send_limit || 0,
//         timezone: data.schedules[0].timezone || 'UTC',
//       } : {};

//       const phases = (data.phases || []).map(phase => ({
//         ...phase,
//         email_sequence: (phase.sequences || []).map(seq => ({
//           subject: seq.subject,
//           wait_days: seq.wait_days,
//           body: seq.body,
//           type: seq.type,
//         })),
//       }));

//       setCampaignData({
//         campaign_id: data.campaign_id,
//         campaign_name: data.campaign_name,
//         campaign_types: types,
//         target_audience: {
//           industry: audience.industries || [],
//           locations: audience.locations || [],
//           roles: audience.roles || [],
//         },
//         campaign_phases: phases,
//         schedule: scheduleObj,
//         tracking,
//         smtp_config: {},
//       });

//       setLoading(false);
//     } catch (err) {
//       setError(err.message);
//       setLoading(false);
//     }
//   };

//   // Enhanced payload preparation that preserves all original data
//   const preparePayloadForUpsert = (formData, originalData) => {
//     // Start with the complete original data to preserve all fields
//     const payload = {
//       ...originalData,

//       // Override with updated form data - only the fields you're editing
//       campaign_name: formData.campaign_name,

//       // Update campaign types while preserving all original fields (id, config_ref, created_at, etc.)
//       campaignTypes: Object.entries(formData.campaign_types).map(([type, config]) => {
//         const originalType = originalData.campaignTypes?.find(ct => ct.campaign_type === type);
//         return {
//           ...originalType, // Preserve all original fields (id, config_ref, created_at, etc.)
//           campaign_type: type,
//           is_active: config.enabled,
//         };
//       }),

//       // Update target audience while preserving all original fields (id, company_size, revenue, created_at, etc.)
//       targetAudience: [{
//         ...(originalData.targetAudience?.[0] || {}), // Preserve all original fields
//         industries: formData.target_audience.industry || [],
//         locations: formData.target_audience.locations || [],
//         roles: formData.target_audience.roles || [],
//       }],

//       // Update phases while preserving all original fields (id, phase_id, dates, created_at, etc.)
//       phases: (formData.campaign_phases || []).map((phase, index) => {
//         const originalPhase = originalData.phases?.[index] || {};
//         return {
//           ...originalPhase, // Preserve all original phase fields
//           name: phase.name,
//           description: phase.description,
//           duration_days: phase.duration_days,
//           sequences: (phase.email_sequence || []).map((seq, seqIndex) => {
//             const originalSeq = originalPhase.sequences?.[seqIndex] || {};
//             return {
//               ...originalSeq, // Preserve all original sequence fields (id, sequence_id, dates, etc.)
//               subject: seq.subject,
//               wait_days: seq.wait_days,
//               body: seq.body,
//               type: seq.type,
//             };
//           })
//         };
//       }),

//       // Update schedules while preserving all original fields (id, outreach_end_date, created_at, etc.)
//       schedules: [{
//         ...(originalData.schedules?.[0] || {}), // Preserve all original fields
//         start_date: formData.schedule.start_date,
//         end_date: formData.schedule.end_date,
//         sending_window_days: formData.schedule.sending_window.days,
//         sending_window_time_range: (formData.schedule.sending_window.time_range || []).join('–'),
//         daily_send_limit: formData.schedule.daily_send_limit || 0,
//         timezone: formData.schedule.timezone || 'UTC',
//       }],

//       // Update tracking while preserving all original fields (id, created_at, etc.)
//       tracking: [{
//         ...(originalData.tracking?.[0] || {}), // Preserve all original fields
//         open_tracking: formData.tracking.open_tracking || false,
//         click_tracking: formData.tracking.click_tracking || false,
//         intent_classification: formData.tracking.intent_classification || false,
//         reply_tracking: formData.tracking.reply_classification || false,
//         bounce_tracking: formData.tracking.bounce_tracking || false,
//       }],

//       // Preserve SMTP config (add form data if available)
//       smtp_config: {
//         ...(originalData.smtp_config || {}),
//         ...(formData.smtp_config || {})
//       },

//       // Preserve all other fields that aren't in the form
//       // replyRules, personalization, etc. are automatically preserved by the spread operator
//     };

//     return payload;
//   };
//   useEffect(() => {
//     if (!isEditing) {
//       setEditingEmailBody({});
//     }
//   }, [isEditing]);
//   const toggleEmailBodyEdit = (phaseIndex, emailIndex) => {
//     const key = `${phaseIndex}-${emailIndex}`;
//     setEditingEmailBody(prev => ({
//       ...prev,
//       [key]: !prev[key]
//     }));
//   };
//   // Updated campaign update handler
//   const handleUpdateCampaign = async () => {
//     if (!campaignData || !originalData) return;

//     try {
//       setLoading(true);
//       const payload = preparePayloadForUpsert(campaignData, originalData);

//       console.log('Sending payload:', payload); // For debugging


//       const response = await axiosPublic.post('campaigns/upsert', payload);

//       if (response.status !== 200) {
//         throw new Error(response.data?.message || 'Failed to update campaign');
//       }

//       await fetchCampaignData();
//       setIsEditing(false);
//       setError(null);
//     } catch (err) {
//       console.error('Update error:', err);
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Alternative approach: Deep merge utility function
//   const deepMerge = (target, source) => {
//     const result = { ...target };

//     for (const key in source) {
//       if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
//         result[key] = deepMerge(target[key] || {}, source[key]);
//       } else {
//         result[key] = source[key];
//       }
//     }

//     return result;
//   };

//   const handleCampaignTypeChange = (type) => {
//     if (!isEditing || !campaignData) return;
//     setCampaignData(prev => ({
//       ...prev,
//       campaign_types: {
//         ...prev.campaign_types,
//         [type]: {
//           ...prev.campaign_types?.[type],
//           enabled: !prev.campaign_types?.[type]?.enabled
//         }
//       }
//     }));
//   };

//   const handleDayChange = (day) => {
//     if (!isEditing || !campaignData) return;
//     setCampaignData(prev => {
//       const current = prev.schedule?.sending_window?.days || [];
//       const updated = current.includes(day)
//         ? current.filter(d => d !== day)
//         : [...current, day];
//       return {
//         ...prev,
//         schedule: {
//           ...prev.schedule,
//           sending_window: {
//             ...prev.schedule?.sending_window,
//             days: updated
//           }
//         }
//       };
//     });
//   };

//   const handlePhaseUpdate = (index, field, value) => {
//     if (!campaignData) return;
//     setCampaignData(prev => {
//       const phases = [...(prev.campaign_phases || [])];
//       phases[index] = { ...phases[index], [field]: value };
//       return { ...prev, campaign_phases: phases };
//     });
//   };

//   const updateEmailInPhase = (phaseIndex, emailIndex, field, value) => {
//     if (!campaignData) return;
//     setCampaignData(prev => {
//       const phases = [...(prev.campaign_phases || [])];
//       phases[phaseIndex].email_sequence[emailIndex] = {
//         ...phases[phaseIndex].email_sequence[emailIndex],
//         [field]: value
//       };
//       return { ...prev, campaign_phases: phases };
//     });
//   };

//   if (loading) {
//     return (
//       <div className="min-h-72 bg-gray-50 flex items-center justify-center">
//         <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
//           <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-200 border-t-[#0056D2] mx-auto mb-4"></div>
//           <p className="text-gray-600 text-xs text-center">Loading campaign data...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-72 bg-gray-50 flex items-center justify-center">
//         <div className="bg-white p-6 rounded-lg shadow-sm border border-red-200">
//           <p className="text-red-600 text-xs mb-4 text-center">Error: {error}</p>
//           <button
//             onClick={() => fetchCampaignData()}
//             className="w-full px-4 py-2 bg-[#0056D2] text-white text-xs rounded hover:bg-blue-700"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!campaignData) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
//           <p className="text-gray-600 text-xs text-center">No campaign data available</p>
//         </div>
//       </div>
//     );
//   }

//   // Function to render buttons based on status
//   const renderActionButtons = () => {
//     if (curStatus === "Campaign Outreach" && (subStatus === "Cancelled" || subStatus === "Completed")) {
//       return null; // No buttons for Cancelled status
//     }
//     if (curStatus === "Campaign Strategy") {
//       return (
//         <div className="flex gap-3">
//           {!isEditing ? (
//             <button
//               onClick={() => setIsEditing(true)}
//               className="flex items-center px-4 py-2 text-xs font-medium text-white bg-[#0056D2] hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
//             >
//               <Edit3 className="h-4 w-4 mr-2" />
//               Edit Campaign
//             </button>
//           ) : (
//             <div className="flex gap-3">
//               <button
//                 onClick={() => setIsEditing(false)}
//                 className="px-4 py-2 text-xs font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleUpdateCampaign}
//                 className="px-4 py-2 text-xs font-medium text-white bg-[#0056D2] hover:bg-blue-700 rounded-lg transition-colors"
//               >
//                 Save Changes
//               </button>
//             </div>
//           )}
//           <button
//             onClick={() => handleStartCampagn()}
//             className="flex items-center px-4 py-2 text-xs font-medium text-white bg-[#0056D2] hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
//           >
//             Start Campaign
//           </button>
//         </div>
//       );
//     } else if (curStatus === "Campaign Outreach") {
//       return (
//         <div className="flex gap-3">
//           <button
//             onClick={handleStopCampaign}
//             className="flex items-center px-4 py-2 text-xs font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors cursor-pointer"
//           >
//             <Square className="h-4 w-4 mr-2" />
//             Stop Campaign
//           </button>
//           {subStatus !== "Paused" ? (
//             <button
//               onClick={handlePauseCampaign}
//               className="flex items-center px-4 py-2 text-xs font-medium text-white bg-yellow-600 hover:bg-yellow-700 rounded-lg transition-colors cursor-pointer"
//             >
//               <Pause className="h-4 w-4 mr-2" />
//               Pause Campaign
//             </button>
//           ) : (
//             <button
//               onClick={handleModifiedDates}
//               className="flex items-center px-4 py-2 text-xs font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors cursor-pointer"
//             >
//               <Play className="h-4 w-4 mr-2" />
//               Resume Campaign
//             </button>
//           )}
//         </div>
//       );
//     }
//     return null;
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Confirmation Popup */}
//       <ConfirmationPopup
//         isOpen={popup.isOpen}
//         onClose={() => setPopup({ isOpen: false, message: '', title: '' })}
//         campaignId={campaignData.campaign_id || ''}
//         handleClick={(data) => handleResumeCampaign(data)}
//       />

//       {/* Header */}
//       <div className="bg-white border-b border-gray-200 shadow-sm">
//         <div className="max-w-full px-6 py-4">
//           <div className="flex justify-between items-center">
//             <div>
//               <h1 className="text-sm font-bold text-gray-900">Campaign Settings</h1>
//               <p className="text-xs text-gray-500 mt-1">Manage your email campaign configuration</p>
//             </div>
//             {renderActionButtons()}
//           </div>
//         </div>
//       </div>

//       <div className="flex gap-6 p-6">
//         {/* Left Sidebar */}
//         <div className="w-80 space-y-6">

//           {/* Campaign Information */}
//           <div className="bg-white rounded-lg shadow-sm border border-gray-200">
//             <div className="bg-[#0056D2] px-4 py-3 rounded-t-lg">
//               <div className="flex items-center text-white">
//                 <Settings className="h-4 w-4 mr-2" />
//                 <h2 className="text-xs font-semibold">Campaign Information</h2>
//               </div>
//             </div>
//             <div className="p-4 space-y-4">
//               <div>
//                 <label className="block text-xs font-medium text-gray-700 mb-1">Campaign ID</label>
//                 <input
//                   type="text"
//                   value={campaignData.campaign_id || ''}
//                   disabled
//                   className="w-full px-2 py-1 border border-gray-300 bg-gray-50 text-gray-900 text-xs rounded-md"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-medium text-gray-700 mb-1">Campaign Name</label>
//                 <input
//                   type="text"
//                   value={campaignData.campaign_name || ''}
//                   disabled
//                   className="w-full px-2 py-1 border border-gray-300 bg-gray-50 text-gray-900 text-xs rounded-md"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Campaign Types */}
//           {campaignData.campaign_types && (
//             <div className="bg-white rounded-lg shadow-sm border border-gray-200">
//               <div className="bg-[#0056D2] px-4 py-3 rounded-t-lg">
//                 <div className="flex items-center text-white">
//                   <Mail className="h-4 w-4 mr-2" />
//                   <h2 className="text-xs font-semibold">Campaign Types</h2>
//                 </div>
//               </div>
//               <div className="p-4 space-y-3">
//                 {Object.entries(campaignData.campaign_types).map(([type, config]) => (
//                   <div key={type} className="flex items-center justify-between">
//                     <span className="text-xs text-gray-700 font-medium">{config.label || type}</span>
//                     <input
//                       type="checkbox"
//                       checked={config.enabled || false}
//                       onChange={() => handleCampaignTypeChange(type)}
//                       disabled={!isEditing}
//                       className="h-3 w-3 text-[#0056D2] focus:ring-[#0056D2] border-gray-300 rounded"
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//           {/*  
//           {campaignData.schedule && (
//             <div className="bg-white rounded-lg shadow-sm border border-gray-200">
//               <div className="bg-[#0056D2] px-4 py-3 rounded-t-lg">
//                 <div className="flex items-center text-white">
//                   <Calendar className="h-4 w-4 mr-2" />
//                   <h2 className="text-xs font-semibold">Schedule</h2>
//                 </div>
//               </div>
//               <div className="p-4 space-y-4">
//                 <div className="grid grid-cols-2 gap-3">
//                   <div>
//                     <label className="block text-xs font-medium text-gray-700 mb-1">Start Date</label>
//                     <input
//                       type="date"
//                       value={campaignData.schedule.start_date || ''}
//                       onChange={(e) => setCampaignData(prev => ({
//                         ...prev,
//                         schedule: { ...prev.schedule, start_date: e.target.value }
//                       }))}
//                       disabled={!isEditing}
//                       className={`w-full px-2 py-1 border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-medium text-gray-700 mb-1">End Date</label>
//                     <input
//                       type="date"
//                       value={campaignData.schedule.end_date || ''}
//                       onChange={(e) => setCampaignData(prev => ({
//                         ...prev,
//                         schedule: { ...prev.schedule, end_date: e.target.value }
//                       }))}
//                       disabled={!isEditing}
//                       className={`w-full px-2 py-1 border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
//                     />
//                   </div>
//                 </div>
               
//                 <div>
//                   <label className="block text-xs font-medium text-gray-700 mb-2">Sending Days</label>
//                   <div className="grid grid-cols-2 gap-2">
//                     {allDays.map((day) => (
//                       <label key={day} className="flex items-center text-xs text-gray-700">
//                         <input
//                           type="checkbox"
//                           checked={(campaignData?.schedule?.sending_window?.days || []).includes(day)}
//                           onChange={() => handleDayChange(day)}
//                           disabled={!isEditing}
//                           className="h-3 w-3 text-[#0056D2] focus:ring-[#0056D2] border-gray-300 rounded mr-2"
//                         />
//                         {day.substring(0, 3)}
//                       </label>
//                     ))}
//                   </div>
//                 </div>
               
//                 <div className="grid grid-cols-2 gap-3">
//                   <div>
//                     <label className="block text-xs font-medium text-gray-700 mb-1">From</label>
//                     <input
//                       type="time"
//                       value={campaignData?.schedule?.sending_window?.time_range?.[0] || ''}
//                       onChange={(e) => setCampaignData(prev => ({
//                         ...prev,
//                         schedule: {
//                           ...prev.schedule,
//                           sending_window: {
//                             ...prev.schedule.sending_window,
//                             time_range: [e.target.value, prev.schedule.sending_window.time_range?.[1] || '']
//                           }
//                         }
//                       }))}
//                       disabled={!isEditing}
//                       className={`w-full px-2 py-1 border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-medium text-gray-700 mb-1">To</label>
//                     <input
//                       type="time"
//                       value={campaignData?.schedule?.sending_window?.time_range?.[1] || ''}
//                       onChange={(e) => setCampaignData(prev => ({
//                         ...prev,
//                         schedule: {
//                           ...prev.schedule,
//                           sending_window: {
//                             ...prev.schedule.sending_window,
//                             time_range: [prev.schedule.sending_window.time_range?.[0] || '', e.target.value]
//                           }
//                         }
//                       }))}
//                       disabled={!isEditing}
//                       className={`w-full px-2 py-1 border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
//                     />
//                   </div>
//                 </div>
               
//                 <div>
//                   <label className="block text-xs font-medium text-gray-700 mb-1">Daily Send Limit</label>
//                   <input
//                     type="number"
//                     value={campaignData.schedule.daily_send_limit || 0}
//                     onChange={(e) => setCampaignData(prev => ({
//                       ...prev,
//                       schedule: { ...prev.schedule, daily_send_limit: parseInt(e.target.value) || 0 }
//                     }))}
//                     disabled={!isEditing}
//                     className={`w-full px-2 py-1 border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
//                   />
//                 </div>
//               </div>
//             </div>
//           )} */}



//           {campaignData.schedule && (
//             <div className="bg-white rounded-lg shadow-sm border border-gray-200">
//               <div className="bg-[#0056D2] px-4 py-3 rounded-t-lg">
//                 <div className="flex items-center text-white">
//                   <Calendar className="h-4 w-4 mr-2" />
//                   <h2 className="text-xs font-semibold">Schedule</h2>
//                 </div>
//               </div>
//               <div className="p-4 space-y-4">
//                 {(Object.keys(validationErrors).length > 0 || Object.keys(validationWarnings).length > 0) && (
//                   <div className="mb-4 space-y-2">
//                     {Object.entries(validationErrors).map(([key, message]) => (
//                       <div key={key} className="bg-red-50 border-l-4 border-red-500 p-3 rounded-r-md">
//                         <div className="flex items-start">
//                           <AlertCircle className="h-4 w-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
//                           <div>
//                             <p className="text-xs font-medium text-red-800">{message}</p>
//                           </div>
//                         </div>
//                       </div>
//                     ))}

//                     {Object.entries(validationWarnings).map(([key, message]) => (
//                       <div key={key} className="bg-yellow-50 border-l-4 border-yellow-500 p-3 rounded-r-md">
//                         <div className="flex items-start">
//                           <AlertCircle className="h-4 w-4 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
//                           <div>
//                             <p className="text-xs font-medium text-yellow-800">{message}</p>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}

//                 <div className="grid grid-cols-2 gap-3">
//                   <div>
//                     <label className="block text-xs font-medium text-gray-700 mb-1">Start Date</label>
//                     <input
//                       type="date"
//                       value={campaignData.schedule.start_date || ''}
//                       onChange={(e) => {
//                         setCampaignData(prev => ({
//                           ...prev,
//                           schedule: { ...prev.schedule, start_date: e.target.value }
//                         }));
//                         if (validationErrors.start_date) {
//                           setValidationErrors(prev => {
//                             const newErrors = { ...prev };
//                             delete newErrors.start_date;
//                             return newErrors;
//                           });
//                         }
//                       }}
//                       disabled={!isEditing}
//                       className={`w-full px-2 py-1 border ${validationErrors.start_date ? 'border-red-500' : 'border-gray-300'} ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
//                     />
//                     {validationErrors.start_date && (
//                       <p className="text-xs text-red-500 mt-1">{validationErrors.start_date}</p>
//                     )}
//                   </div>
//                   <div>
//                     <label className="block text-xs font-medium text-gray-700 mb-1">End Date</label>
//                     <input
//                       type="date"
//                       value={campaignData.schedule.end_date || ''}
//                       onChange={(e) => {
//                         setCampaignData(prev => ({
//                           ...prev,
//                           schedule: { ...prev.schedule, end_date: e.target.value }
//                         }));
//                         if (validationErrors.end_date) {
//                           setValidationErrors(prev => {
//                             const newErrors = { ...prev };
//                             delete newErrors.end_date;
//                             return newErrors;
//                           });
//                         }
//                       }}
//                       disabled={!isEditing}
//                       className={`w-full px-2 py-1 border ${validationErrors.end_date ? 'border-red-500' : 'border-gray-300'} ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
//                     />
//                     {validationErrors.end_date && (
//                       <p className="text-xs text-red-500 mt-1">{validationErrors.end_date}</p>
//                     )}
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-medium text-gray-700 mb-2">Sending Days</label>
//                   <div className="grid grid-cols-2 gap-2">
//                     {allDays.map((day) => (
//                       <label key={day} className="flex items-center text-xs text-gray-700">
//                         <input
//                           type="checkbox"
//                           checked={(campaignData?.schedule?.sending_window?.days || []).includes(day)}
//                           onChange={() => {
//                             handleDayChange(day);
//                             if (validationErrors.sending_days) {
//                               setValidationErrors(prev => {
//                                 const newErrors = { ...prev };
//                                 delete newErrors.sending_days;
//                                 return newErrors;
//                               });
//                             }
//                           }}
//                           disabled={!isEditing}
//                           className="h-3 w-3 text-[#0056D2] focus:ring-[#0056D2] border-gray-300 rounded mr-2"
//                         />
//                         {day.substring(0, 3)}
//                       </label>
//                     ))}
//                   </div>
//                   {validationErrors.sending_days && (
//                     <p className="text-xs text-red-500 mt-1">{validationErrors.sending_days}</p>
//                   )}
//                   {validationWarnings.sending_days && !validationErrors.sending_days && (
//                     <p className="text-xs text-yellow-600 mt-1">{validationWarnings.sending_days}</p>
//                   )}
//                 </div>

//                 <div className="grid grid-cols-2 gap-3">
//                   <div>
//                     <label className="block text-xs font-medium text-gray-700 mb-1">From</label>
//                     <input
//                       type="time"
//                       value={campaignData?.schedule?.sending_window?.time_range?.[0] || ''}
//                       onChange={(e) => setCampaignData(prev => ({
//                         ...prev,
//                         schedule: {
//                           ...prev.schedule,
//                           sending_window: {
//                             ...prev.schedule.sending_window,
//                             time_range: [e.target.value, prev.schedule.sending_window.time_range?.[1] || '']
//                           }
//                         }
//                       }))}
//                       disabled={!isEditing}
//                       className={`w-full px-2 py-1 border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-medium text-gray-700 mb-1">To</label>
//                     <input
//                       type="time"
//                       value={campaignData?.schedule?.sending_window?.time_range?.[1] || ''}
//                       onChange={(e) => {
//                         setCampaignData(prev => ({
//                           ...prev,
//                           schedule: {
//                             ...prev.schedule,
//                             sending_window: {
//                               ...prev.schedule.sending_window,
//                               time_range: [prev.schedule.sending_window.time_range?.[0] || '', e.target.value]
//                             }
//                           }
//                         }));
//                         if (validationWarnings.sending_time) {
//                           setValidationWarnings(prev => {
//                             const newWarnings = { ...prev };
//                             delete newWarnings.sending_time;
//                             return newWarnings;
//                           });
//                         }
//                       }}
//                       disabled={!isEditing}
//                       className={`w-full px-2 py-1 border ${validationWarnings.sending_time ? 'border-yellow-500' : 'border-gray-300'} ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
//                     />
//                     {validationWarnings.sending_time && (
//                       <p className="text-xs text-yellow-600 mt-1">{validationWarnings.sending_time}</p>
//                     )}
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-medium text-gray-700 mb-1">Daily Send Limit</label>
//                   <input
//                     type="number"
//                     value={campaignData.schedule.daily_send_limit || 0}
//                     onChange={(e) => setCampaignData(prev => ({
//                       ...prev,
//                       schedule: { ...prev.schedule, daily_send_limit: parseInt(e.target.value) || 0 }
//                     }))}
//                     disabled={!isEditing}
//                     className={`w-full px-2 py-1 border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
//                   />
//                 </div>
//               </div>
//             </div>
//           )}


//           {/* Tracking */}
//           {campaignData.tracking && (
//             <div className="bg-white rounded-lg shadow-sm border border-gray-200">
//               <div className="bg-[#0056D2] px-4 py-3 rounded-t-lg">
//                 <div className="flex items-center text-white">
//                   <Activity className="h-4 w-4 mr-2" />
//                   <h2 className="text-xs font-semibold">Tracking Options</h2>
//                 </div>
//               </div>
//               <div className="p-4 space-y-3">
//                 {[
//                   { key: 'open_tracking', label: 'Track Opens' },
//                   { key: 'click_tracking', label: 'Track Clicks' },
//                   { key: 'intent_classification', label: 'Intent Classification' },
//                   { key: 'reply_classification', label: 'Reply Classification' },
//                   { key: 'bounce_tracking', label: 'Bounce Tracking' }
//                 ].map((item) => (
//                   <div key={item.key} className="flex items-center justify-between">
//                     <span className="text-xs text-gray-700 font-medium">{item.label}</span>
//                     <input
//                       type="checkbox"
//                       checked={campaignData.tracking[item.key] || false}
//                       onChange={(e) => setCampaignData(prev => ({
//                         ...prev,
//                         tracking: { ...prev.tracking, [item.key]: e.target.checked }
//                       }))}
//                       disabled={!isEditing}
//                       className="h-3 w-3 text-[#0056D2] focus:ring-[#0056D2] border-gray-300 rounded"
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Main Content */}
//         <div className="flex-1 space-y-6">

//           {/* Target Audience */}
//           {campaignData.target_audience && (
//             <div className="bg-white rounded-lg shadow-sm border border-gray-200">
//               <div className="bg-[#0056D2] px-4 py-3 rounded-t-lg">
//                 <div className="flex items-center text-white">
//                   <Target className="h-4 w-4 mr-2" />
//                   <h2 className="text-xs font-semibold">Target Audience</h2>
//                 </div>
//               </div>
//               <div className="p-6">
//                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

//                   {/* Industries */}
//                   <div>
//                     <h3 className="text-xs font-semibold text-gray-900 mb-3">Industries</h3>
//                     <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-md p-3 bg-gray-50">
//                       {(campaignData.target_audience.industry || []).length > 0 ? (
//                         (campaignData.target_audience.industry || []).map((industry, index) => (
//                           <div key={index} className="text-xs text-gray-700 py-1 border-b border-gray-100 last:border-b-0">
//                             {industry}
//                           </div>
//                         ))
//                       ) : (
//                         <p className="text-xs text-gray-500 italic">No industries specified</p>
//                       )}
//                     </div>
//                   </div>

//                   {/* Locations */}
//                   <div>
//                     <h3 className="text-xs font-semibold text-gray-900 mb-3">Locations</h3>
//                     <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-md p-3 bg-gray-50">
//                       {(campaignData.target_audience.locations || []).length > 0 ? (
//                         (campaignData.target_audience.locations || []).map((location, index) => (
//                           <div key={index} className="text-xs text-gray-700 py-1 border-b border-gray-100 last:border-b-0">
//                             {location}
//                           </div>
//                         ))
//                       ) : (
//                         <p className="text-xs text-gray-500 italic">No locations specified</p>
//                       )}
//                     </div>
//                   </div>

//                   {/* Roles */}
//                   <div>
//                     <h3 className="text-xs font-semibold text-gray-900 mb-3">Roles</h3>
//                     <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-md p-3 bg-gray-50">
//                       {(campaignData.target_audience.roles || []).length > 0 ? (
//                         (campaignData.target_audience.roles || []).map((role, index) => (
//                           <div key={index} className="text-xs text-gray-700 py-1 border-b border-gray-100 last:border-b-0">
//                             {role}
//                           </div>
//                         ))
//                       ) : (
//                         <p className="text-xs text-gray-500 italic">No roles specified</p>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Campaign Phases */}
//           {campaignData.campaign_phases && (
//             <div className="bg-white rounded-lg shadow-sm border border-gray-200">
//               <div className="bg-[#0056D2] px-4 py-3 rounded-t-lg">
//                 <h2 className="text-xs font-semibold text-white">Campaign Phases</h2>
//               </div>
//               <div className="p-3 h-[105vh] overflow-y-auto">
//                 <div className="space-y-6">
//                   {campaignData.campaign_phases.map((phase, phaseIndex) => (
//                     <div key={phaseIndex} className="border border-gray-200 rounded-lg overflow-hidden">
//                       <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                           <div>
//                             <label className="block text-xs font-medium text-gray-700 mb-1">Phase Name</label>
//                             <input
//                               type="text"
//                               value={phase.name || ''}
//                               onChange={(e) => handlePhaseUpdate(phaseIndex, "name", e.target.value)}
//                               disabled={!isEditing}
//                               className={`w-full px-2 py-1 text-xs border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-100'} text-gray-900 rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
//                             />
//                           </div>
//                           <div>
//                             <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
//                             <input
//                               type="text"
//                               value={phase.description || ''}
//                               onChange={(e) => handlePhaseUpdate(phaseIndex, "description", e.target.value)}
//                               disabled={!isEditing}
//                               className={`w-full px-2 py-1 text-xs border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-100'} text-gray-900 rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
//                             />
//                           </div>
//                           <div>
//                             <label className="block text-xs font-medium text-gray-700 mb-1">Duration (Days)</label>
//                             <input
//                               type="number"
//                               value={phase.duration_days || 0}
//                               disabled
//                               className="w-full px-2 py-1 text-xs border border-gray-300 bg-gray-100 text-gray-900 rounded-md"
//                             />
//                           </div>
//                         </div>
//                       </div>
//                       <div className="p-4">
//                         <h4 className="text-xs font-medium text-gray-900 mb-3">Email Sequence</h4>
//                         <div className="space-y-4">
//                           {(phase.email_sequence || []).map((email, emailIdx) => (
//                             <div key={emailIdx} className="bg-gray-50 border border-gray-200 rounded-md p-4">
//                               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
//                                 <div>
//                                   <label className="block text-xs font-medium text-gray-700 mb-1">Subject Line</label>
//                                   <input
//                                     type="text"
//                                     value={email.subject || ''}
//                                     onChange={(e) => updateEmailInPhase(phaseIndex, emailIdx, "subject", e.target.value)}
//                                     disabled={!isEditing}
//                                     className={`w-full px-2 py-1 text-xs border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-100'} text-gray-900 rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
//                                   />
//                                 </div>
//                                 <div>
//                                   <label className="block text-xs font-medium text-gray-700 mb-1">Wait Days</label>
//                                   <input
//                                     type="number"
//                                     value={email.wait_days || 0}
//                                     disabled
//                                     className="w-full px-2 py-1 text-xs border border-gray-300 bg-gray-100 text-gray-900 rounded-md"
//                                   />
//                                 </div>
//                                 <div>
//                                   <label className="block text-xs font-medium text-gray-700 mb-1">Type</label>
//                                   <input
//                                     type="text"
//                                     value={email.type || ''}
//                                     disabled
//                                     className="w-full px-2 py-1 text-xs border border-gray-300 bg-gray-100 text-gray-900 rounded-md"
//                                   />
//                                 </div>
//                               </div>
//                               <div>
//                                 <div className="flex items-center justify-between mb-1">
//                                   <label className="block text-xs font-medium text-gray-700">Email Body</label>
//                                   {isEditing && (
//                                     <button
//                                       onClick={() => toggleEmailBodyEdit(phaseIndex, emailIdx)}
//                                       className="text-xs text-[#0056D2] hover:text-blue-700 font-medium flex items-center gap-1"
//                                     >
//                                       {editingEmailBody[`${phaseIndex}-${emailIdx}`] ? (
//                                         <>
//                                           <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                           </svg>
//                                           Done
//                                         </>
//                                       ) : (
//                                         <>
//                                           <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                                           </svg>
//                                           Edit
//                                         </>
//                                       )}
//                                     </button>
//                                   )}
//                                 </div>

//                                 {editingEmailBody[`${phaseIndex}-${emailIdx}`] ? (
//                                   <>
//                              <ReactQuill
//  value={email.body || ''}
//  onChange={(value) => updateEmailInPhase(phaseIndex, emailIdx, "body", value)}
//  theme="snow"
//  className="w-full px-2 py-1 text-xs border border-gray-300 bg-white text-gray-900 rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
// />
// </>
//                                 ) : (
//                                   <div
//                                     className="w-full px-2 py-1 text-xs border border-gray-300 bg-gray-100 text-gray-900 rounded-md min-h-[6rem] overflow-y-auto"
//                                     dangerouslySetInnerHTML={{
//                                       __html: email.body || '<p class="text-gray-500"> mail format not available.</p>',
//                                     }}
//                                   />
//                                 )}
//                               </div>
//                             </div>
//                           ))}
//                           {(!phase.email_sequence || phase.email_sequence.length === 0) && (
//                             <div className="text-center py-8 text-gray-500">
//                               <p className="text-xs">No email sequences defined for this phase</p>
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                   {(!campaignData.campaign_phases || campaignData.campaign_phases.length === 0) && (
//                     <div className="text-center py-12 text-gray-500">
//                       <p className="text-xs">No campaign phases configured</p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {
//         feedback && (
//           <FeedBackForm onSkip={handleSkip} onSubmit={handleSubmit} />
//         )
//       }
//     </div>
//   );
// };

// export default EmailCampaignSettings;
"use client";
import React, { useState, useEffect } from "react";
import {
  Edit3,
  Settings,
  Mail,
  Target,
  Calendar,
  Activity,
  Play,
  Pause,
  Square,
  X,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { axiosPublic } from "@/app/api/constant";
import { toast } from "react-toastify";
import FeedBackForm from "../forms/FeedBackForm";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import {Wand2, Check, RefreshCw, Sparkles } from 'lucide-react';

const RephrasePopup = ({
  isOpen,
  onClose,
  emailBody,
  onSubmit,
  phaseIndex,
}) => {
  const [instruction, setInstruction] = useState("");
  const [generated, setGenerated] = useState("");
  const [loading, setLoading] = useState(false);
  const [showInstruction, setShowInstruction] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState("current");
  const [error, setError] = useState("");
const [currentEditable, setCurrentEditable] = useState(emailBody);

 useEffect(() => {
  if (isOpen) {
    setInstruction("");
    setGenerated("");
    setShowInstruction(false);
    setSelectedVersion("current");
    setError("");
    setCurrentEditable(emailBody);
  }
}, [isOpen, emailBody]);


  const callRephraseAPI = async () => {
    if (!instruction.trim()) return;

    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Authentication token not found. Please log in again.");
      }

      const response = await axiosPublic.post(
        "/email/rephrase",
        {
          email_html: emailBody,
          phase_index: phaseIndex,
          instruction: instruction,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setGenerated(response.data.rephrased_email);
      setSelectedVersion("generated");
    } catch (err) {
      console.error("Rephrase API error:", err);
      setError(err.message || "Failed to generate rephrase. Please try again.");
    } finally {
      setLoading(false);
    }
  };

const handleSubmit = () => {
  let finalBody;
  if (selectedVersion === "generated") {
    finalBody = generated;
  } else {
    finalBody = currentEditable;
  }
  onSubmit(finalBody);
  onClose();
};

  const quickPrompts = [
    "Make it more professional",
    "Make it more friendly",
    "Make it shorter",
    "Add more details",
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 ">
      <div className="bg-white w-full max-w-5xl h-[85vh] flex flex-col shadow-lg border border-gray-200 rounded-3xl">
        <div className="flex justify-between rounded-t-xl items-center px-4 py-2 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-blue-100 rounded-md">
              <Edit3 className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              {/* <h2 className="text-sm font-semibold text-gray-900">Email Editor</h2> */}
              <p className="text-xs text-gray-600">Rephrase and enhance content</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col">
          {!showInstruction ? (
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="mb-4">
                <div className="flex items-center gap-1 mb-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  <h3 className="text-sm font-medium text-gray-900">Current Email (Editable)</h3>
                </div>
                <div className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
                 <ReactQuill
  value={currentEditable}
  onChange={setCurrentEditable}
  theme="snow"
  className="min-h-[220px] text-sm"
/>

                </div>
              </div>
              <div className="flex justify-center">
                <button
                  onClick={() => setShowInstruction(true)}
                  className="flex items-center gap-1 px-4 py-2 text-sm bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg"
                >
                  <Sparkles className="w-4 h-4" />
                  Start AI Enhancement
                </button>
              </div>
            </div>
          ) : (
            // Enhancement View
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Instruction Panel */}
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                <div className="flex items-center gap-1 mb-2">
                  <Wand2 className="w-4 h-4 text-purple-600" />
                  <h3 className="text-sm font-medium text-gray-900">Enhancement Instructions</h3>
                </div>

                {/* Quick Prompts */}
                <div className="mb-2">
                  <p className="text-xs text-gray-600 mb-1">Quick suggestions:</p>
                  <div className="flex flex-wrap gap-1">
                    {quickPrompts.map((prompt, index) => (
                      <button
                        key={index}
                        onClick={() => setInstruction(prompt)}
                        className="px-2 py-0.5 text-xs bg-white border border-gray-300 rounded-full hover:border-blue-400 hover:bg-blue-50 transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <textarea
                    className="flex-1 min-h-[60px] border border-gray-300 rounded-md p-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
                    placeholder="Describe how you want to modify your email..."
                    value={instruction}
                    onChange={(e) => setInstruction(e.target.value)}
                  />
                  <button
                    onClick={callRephraseAPI}
                    disabled={loading || !instruction.trim()}
                    className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center gap-1"
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="w-3 h-3 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3" />
                        Generate
                      </>
                    )}
                  </button>
                </div>

                {error && (
                  <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-md">
                    <p className="text-xs text-red-600">{error}</p>
                  </div>
                )}
              </div>

              {/* Comparison View */}
              <div className="flex-1 overflow-y-auto">
                {generated ? (
                  <div className="p-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 h-full">
                      {/* Current Version */}
                      <div className="border border-gray-200 rounded-md overflow-hidden bg-white">
                        <div className="p-2 bg-gray-50 border-b border-gray-200">
                          <label className="flex items-center gap-2 cursor-pointer text-sm">
                            <input
                              type="radio"
                              name="selectedVersion"
                              checked={selectedVersion === "current"}
                              onChange={() => setSelectedVersion("current")}
                              className="w-3 h-3 text-blue-600 border-gray-300"
                            />
                            Original Email
                          </label>
                        </div>
                        <div className="h-64">
                          <ReactQuill
                            value={emailBody}
                            readOnly
                            theme="bubble"
                            className="h-full text-sm"
                          />
                        </div>
                      </div>

                      {/* Generated Version */}
                      <div className="border border-gray-200 rounded-md overflow-hidden bg-white">
                        <div className="p-2 bg-gradient-to-r from-green-50 to-blue-50 border-b border-gray-200">
                          <label className="flex items-center gap-2 cursor-pointer text-sm">
                            <input
                              type="radio"
                              name="selectedVersion"
                              checked={selectedVersion === "generated"}
                              onChange={() => setSelectedVersion("generated")}
                              className="w-3 h-3 text-blue-600 border-gray-300"
                            />
                            AI Enhanced Version
                            <span className="px-1 py-0.5 bg-green-100 text-green-800 text-[10px] rounded-full">
                              New
                            </span>
                          </label>
                        </div>
                        <div className="h-64">
                          <ReactQuill
                            value={generated}
                            readOnly
                            theme="bubble"
                            className="h-full text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4">
                    <div className="text-center py-8">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Wand2 className="w-6 h-6 text-gray-400" />
                      </div>
                      <p className="text-xs text-gray-500">
                        Enter instructions above and click Generate to see AI enhancements
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t rounded-b-xl border-gray-200 bg-white flex justify-between items-center">
          <button
            onClick={onClose}
            className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
          >
            Cancel
          </button>

          <div className="flex gap-2">
            {showInstruction && generated && (
              <button
                onClick={() => {
                  setGenerated("");
                  setSelectedVersion("current");
                  setInstruction("");
                  setError("");
                }}
                className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Reset
              </button>
            )}

            <button
              onClick={handleSubmit}
              disabled={showInstruction && !generated && selectedVersion === "generated"}
              className="flex items-center gap-1 px-4 py-1.5 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
            >
              <Check className="w-3 h-3" />
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};



// Confirmation Popup Component
const ConfirmationPopup = ({ isOpen, onClose, campaignId, handleClick }) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);
  const [showResponse, setShowResponse] = useState(false);

  const callAPI = async () => {
    const NoOfdate = Math.floor(
      (new Date(selectedDate) - new Date()) / (1000 * 60 * 60 * 24) + 1
    );
    const json = {
      campaign_id: campaignId,
      start_in_days: NoOfdate,
    };
    // Simulate API delay
    const response = await axiosPublic.post("v1/propose-modified-dates", json);
    return response.data;
  };

  const handleSubmit = async () => {
    if (!selectedDate) return;

    setIsLoading(true);
    try {
      const response = await callAPI(selectedDate);
      setApiResponse(response);
      setShowResponse(true);
    } catch (error) {
      console.error("API call failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmDates = () => {
    debugger;
    handleClick(apiResponse);
  };

  const handleClose = () => {
    onClose();
    setShowResponse(false);
    setApiResponse(null);
    setSelectedDate("");
    setIsLoading(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const DateArrow = () => (
    <div className="flex items-center mx-2">
      <div className="w-8 h-0.5 bg-blue-400"></div>
      <div className="w-0 h-0 border-l-4 border-l-blue-400 border-t-2 border-b-2 border-t-transparent border-b-transparent"></div>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto shadow-2xl">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-blue-600" />
              {showResponse
                ? "Campaign Schedule Updated"
                : "Select Campaign Date"}
            </h2>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>

          {/* Date Selection Form */}
          {!showResponse && (
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                  Campaign Start Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                  disabled={isLoading}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleSubmit}
                  disabled={!selectedDate || isLoading}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 font-medium flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Clock className="w-5 h-5" />
                      Submit Date
                    </>
                  )}
                </button>
                <button
                  onClick={handleClose}
                  disabled={isLoading}
                  className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 disabled:bg-gray-100 transition-colors duration-200 font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* API Response Display */}
          {showResponse && apiResponse && (
            <div className="space-y-6">
              {/* Success Message */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-green-800">
                    Campaign Schedule Updated Successfully
                  </h3>
                  <p className="text-sm text-green-600 mt-1">
                    Campaign ID: {apiResponse.campaign_id} |{" "}
                    {apiResponse.pending_items_count} items pending
                  </p>
                </div>
              </div>

              {/* Overall Schedule */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Overall Campaign Schedule
                </h3>
                <div className="flex items-center justify-between bg-white rounded-lg p-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">
                      Previous Schedule
                    </p>
                    <p className="font-medium text-gray-800">
                      {formatDate(
                        apiResponse.proposed_dates.schedule.old_start_date
                      )}{" "}
                      -{" "}
                      {formatDate(
                        apiResponse.proposed_dates.schedule.old_end_date
                      )}
                    </p>
                  </div>
                  <DateArrow />
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">New Schedule</p>
                    <p className="font-medium text-blue-800">
                      {formatDate(
                        apiResponse.proposed_dates.schedule.new_start_date
                      )}{" "}
                      -{" "}
                      {formatDate(
                        apiResponse.proposed_dates.schedule.new_end_date
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Phases */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  Phase Updates
                </h3>
                {apiResponse.proposed_dates.phases.map((phase, index) => (
                  <div
                    key={phase.phase_id}
                    className="border border-gray-200 rounded-lg p-6"
                  >
                    <h4 className="font-semibold text-gray-800 mb-4 capitalize">
                      {phase.phase_id.replace("_", " ")}
                    </h4>

                    {/* Phase Schedule */}
                    <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4 mb-4">
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-1">Previous</p>
                        <p className="font-medium text-gray-800">
                          {formatDate(phase.old_start_date)} -{" "}
                          {formatDate(phase.old_end_date)}
                        </p>
                      </div>
                      <DateArrow />
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-1">New</p>
                        <p className="font-medium text-blue-800">
                          {formatDate(phase.new_start_date)} -{" "}
                          {formatDate(phase.new_end_date)}
                        </p>
                      </div>
                    </div>

                    {/* Sequences */}
                    {phase.sequences && phase.sequences.length > 0 && (
                      <div className="space-y-3">
                        <h5 className="font-medium text-gray-700">
                          Sequences:
                        </h5>
                        {phase.sequences.map((sequence) => (
                          <div
                            key={sequence.sequence_id}
                            className="bg-white border border-gray-100 rounded-lg p-4"
                          >
                            <p className="text-sm font-medium text-gray-800 mb-3 capitalize">
                              {sequence.sequence_id.replace("_", " ")}
                            </p>
                            <div className="flex items-center justify-between">
                              <div className="text-center">
                                <p className="text-xs text-gray-600 mb-1">
                                  Previous
                                </p>
                                <p className="text-sm font-medium text-gray-800">
                                  {formatDate(sequence.old_start_date)} -{" "}
                                  {formatDate(sequence.old_end_date)}
                                </p>
                              </div>
                              <div className="flex items-center mx-2">
                                <div className="w-6 h-0.5 bg-gray-400"></div>
                                <div className="w-0 h-0 border-l-3 border-l-gray-400 border-t-1.5 border-b-1.5 border-t-transparent border-b-transparent"></div>
                              </div>
                              <div className="text-center">
                                <p className="text-xs text-gray-600 mb-1">
                                  New
                                </p>
                                <p className="text-sm font-medium text-blue-800">
                                  {formatDate(sequence.new_start_date)} -{" "}
                                  {formatDate(sequence.new_end_date)}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Confirmation Button */}
              <div className="pt-6 border-t border-gray-200">
                <button
                  onClick={handleConfirmDates}
                  className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Confirm Changes
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const EmailCampaignSettings = ({ execId, curStatus, subStatus }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingEmailBody, setEditingEmailBody] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [campaignData, setCampaignData] = useState(null);
  const [data, setdata] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [popup, setPopup] = useState({ isOpen: false, message: "", title: "" });

  const [originalData, setOriginalData] = useState(null);
  const [emailConfig, setEmailConfig] = useState("");
  const [rephrasePopup, setRephrasePopup] = useState({
    isOpen: false,
    body: "",
    phaseIndex: null,
    emailIndex: null,
  });

  const allDays = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const [feedback, setFeedback] = useState(false);
  const [isStarting, setIsStarting] = useState(false);

  const handleClose = () => setFeedback(false);

  const handleSkip = () => {
    handleClose();
  };

  const handleSubmit = (data) => {
    handleClose();
  };

  useEffect(() => {

        fetchCampaignData();


  }, [curStatus]);

  const [validationErrors, setValidationErrors] = useState({});
  const [validationWarnings, setValidationWarnings] = useState({});

  const validateSchedule = () => {
    const errors = {};
    const warnings = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!campaignData?.schedule) {
      errors.general = "Schedule configuration is missing";
      return { errors, warnings };
    }

    const { start_date, end_date, sending_window } = campaignData.schedule;

    // Check if dates are valid
    if (!start_date) {
      errors.start_date = "Start date is required";
    }

    if (!end_date) {
      errors.end_date = "End date is required";
    }

    if (start_date && end_date) {
      const startDate = new Date(start_date);
      const endDate = new Date(end_date);

      if (startDate < today) {
        errors.start_date = "Start date cannot be in the past";
      }

      if (endDate < startDate) {
        errors.end_date = "End date cannot be before start date";
      }
    }

    if (!sending_window?.days || sending_window.days.length === 0) {
      errors.sending_days = "At least one sending day must be selected";
    } else {
      const dayNames = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];
      const todayName = dayNames[today.getDay()];

      if (sending_window.days.includes(todayName)) {
        if (
          sending_window.time_range &&
          sending_window.time_range.length === 2
        ) {
          const now = new Date();
          const currentTime = now.getHours() * 60 + now.getMinutes();
          const [toHour, toMinute] = sending_window.time_range[1]
            .split(":")
            .map(Number);
          const toTime = toHour * 60 + toMinute;

          if (currentTime > toTime) {
            warnings.sending_time =
              "Today's sending window has already passed. Campaign will start tomorrow.";
          }
        }
      } else {
        warnings.sending_days =
          "Today is not a selected sending day. Campaign will start on the next available sending day.";
      }
    }

    return { errors, warnings };
  };


const handleStartCampagn = async () => {
  const { errors, warnings } = validateSchedule();
  if (isStarting) return; // extra safety
  setIsStarting(true);
  setValidationErrors(errors);
  setValidationWarnings(warnings);

  if (Object.keys(errors).length > 0) {
    return;
  }

  if (Object.keys(warnings).length > 0) {
    console.log("Campaign start warnings:", warnings);
  }
 
  // 🚫 EMAIL CONFIG CHECK (STOP HERE)
   const blockedUUID = "fb17e8c0-a4d9-11f0-8818-06547798263f";
  if (emailConfig === blockedUUID) {
    toast.error("Please configure email settings before starting the campaign");
    return; // ❗ DO NOT CALL API
  }

  const json = {
    campaign_id: data.campaign_id,
    execution_id: execId,
    client_id: data.client_id,
    created_by: data.created_by,
  };

  const token = localStorage.getItem("token");

  try {
    const res = await axiosPublic.post(`v1/start-campaign`, json, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.status === 200) {
      toast.success("Campaign started successfully");

      try {
        const feedbackRes = await axiosPublic.get(
          "/feedback/validate-feedback",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setFeedback(feedbackRes?.data?.success === true);
      } catch (error) {
        console.log("Feedback validation error", error);
        setIsStarting(false);
      }
    }
  } catch (err) {
    toast.error("Error while starting campaign");
    setIsStarting(false);
  }

  console.log(json);
};


  const handleStopCampaign = async () => {
    try {
      const json = {
        campaign_id: data.campaign_id,
      };
 const token = localStorage.getItem("token");
      await axiosPublic
        .post(`v1/stop-campaign`, json, {
      headers: {
        Authorization: `Bearer ${token}`, // attach token
      },
    })
        .then((res) => {
          if (res.status === 200) {
            toast.success("Campaign stopped successfully");
          }
        })
        .catch((err) => {
          toast.error("Error while stopping campaign");
        });
    } catch (error) {
      toast.error("Error while stopping campaign");
    }
  };

  const handlePauseCampaign = async () => {
    try {
      const json = {
        campaign_id: data.campaign_id,
      };
const token = localStorage.getItem("token");
      await axiosPublic
        .post(`v1/pause-campaign`, json,{
      headers: {
        Authorization: `Bearer ${token}`, // attach token
      },
    })
        .then((res) => {
          if (res.status === 200) {
            setIsPaused(true);
            toast.success("Campaign paused successfully");
          }
        })
        .catch((err) => {
          toast.error("Error while pausing campaign");
        });
    } catch (error) {
      toast.error("Error while pausing campaign");
    }
  };

  const handleModifiedDates = async () => {
    setPopup({ isOpen: true, message: "", title: "" });
  };

  const handleResumeCampaign = async (dates) => {
    const { errors, warnings } = validateSchedule();

    setValidationErrors(errors);
    setValidationWarnings(warnings);

    if (Object.keys(errors).length > 0) {
      return;
    }

    if (Object.keys(warnings).length > 0) {
      console.log("Campaign start warnings:", warnings);
    }
    try {
      const json = {
        campaign_id: data.campaign_id,
        execution_id: execId,
        client_id: data.client_id,
      };
      const token = localStorage.getItem("token");
      await axiosPublic
        .post(`v1/update-dates`, dates,{
      headers: {
        Authorization: `Bearer ${token}`, // attach token
      },
    })
        .then((res) => {
          if (res.status === 200) {
            axiosPublic
              .post(`v1/resume-campaign`, json)
              .then((res) => {
                if (res.status === 200) {
                  toast.success("Campaign resumed successfully");
                  setPopup({ isOpen: false, message: "", title: "" });
                }
              })
              .catch((err) => {
                toast.error("Error while resuming campaign");
              });
          }
        })
        .catch((err) => {
          toast.error("Error while updating campaign dates");
        });
    } catch (error) {
      toast.error("Error while resuming campaign");
    }
  };
  const fetchCampaignData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await fetch(
        `http://localhost:4005/campaigns/getbyid?execution_id=${execId}`,
        {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
      );
     if (response.status === 404) {
  // backend not ready yet → keep loading & retry
  setTimeout(fetchCampaignData, 3000);
  return;
}



if (!response.ok) {
  throw new Error(`HTTP error! status: ${response.status}`);
}


      const apiResult = await response.json();
      console.log("API Result:", apiResult);
      const data = apiResult.data;
     setEmailConfig(apiResult?.metadata?.email_config || "");
     console.log("Email Config:", apiResult?.metadata?.email_config || "");
     console.log(emailConfig)
      // Store the complete original data including all fields
      setOriginalData(apiResult.data); // Add this state variable
      setdata(apiResult.data);

      const audience =
        data.targetAudience && data.targetAudience[0]
          ? data.targetAudience[0]
          : {};
      const types = {};
      (data.campaignTypes || []).forEach((t) => {
        types[t.campaign_type] = {
          ...t,
          enabled: !!t.is_active,
          label: t.campaign_type,
        };
      });

      const tracking =
        data.tracking && data.tracking[0]
          ? {
              open_tracking: data.tracking[0].open_tracking,
              click_tracking: data.tracking[0].click_tracking,
              intent_classification: data.tracking[0].intent_classification,
              reply_classification: data.tracking[0].reply_tracking,
              bounce_tracking: data.tracking[0].bounce_tracking,
            }
          : {};

      const scheduleObj =
        data.schedules && data.schedules[0]
          ? {
              start_date: data.schedules[0].start_date,
              end_date: data.schedules[0].end_date,
              sending_window: {
                days: data.schedules[0].sending_window_days || [],
                time_range: data.schedules[0].sending_window_time_range
                  ? data.schedules[0].sending_window_time_range.split("-")
                  : ["09:00", "17:00"],
              },
              daily_send_limit: data.schedules[0].daily_send_limit || 0,
              timezone: data.schedules[0].timezone || "UTC",
            }
          : {};

      const phases = (data.phases || []).map((phase) => ({
        ...phase,
        email_sequence: (phase.sequences || []).map((seq) => ({
          subject: seq.subject,
          wait_days: seq.wait_days,
          body: seq.body,
          type: seq.type,
        })),
      }));

      setCampaignData({
        campaign_id: data.campaign_id,
        campaign_name: data.campaign_name,
        campaign_types: types,
        target_audience: {
          industry: audience.industries || [],
          locations: audience.locations || [],
          roles: audience.roles || [],
        },
        campaign_phases: phases,
        schedule: scheduleObj,
        tracking,
        smtp_config: {},
      });

      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  // Enhanced payload preparation that preserves all original data
  const preparePayloadForUpsert = (formData, originalData) => {
    // Start with the complete original data to preserve all fields
    const payload = {
      ...originalData,

      // Override with updated form data - only the fields you're editing
      campaign_name: formData.campaign_name,

      // Update campaign types while preserving all original fields (id, config_ref, created_at, etc.)
      campaignTypes: Object.entries(formData.campaign_types).map(
        ([type, config]) => {
          const originalType = originalData.campaignTypes?.find(
            (ct) => ct.campaign_type === type
          );
          return {
            ...originalType, // Preserve all original fields (id, config_ref, created_at, etc.)
            campaign_type: type,
            is_active: config.enabled,
          };
        }
      ),

      // Update target audience while preserving all original fields (id, company_size, revenue, created_at, etc.)
      targetAudience: [
        {
          ...(originalData.targetAudience?.[0] || {}), // Preserve all original fields
          industries: formData.target_audience.industry || [],
          locations: formData.target_audience.locations || [],
          roles: formData.target_audience.roles || [],
        },
      ],

      // Update phases while preserving all original fields (id, phase_id, dates, created_at, etc.)
      phases: (formData.campaign_phases || []).map((phase, index) => {
        const originalPhase = originalData.phases?.[index] || {};
        return {
          ...originalPhase, // Preserve all original phase fields
          name: phase.name,
          description: phase.description,
          duration_days: phase.duration_days,
          sequences: (phase.email_sequence || []).map((seq, seqIndex) => {
            const originalSeq = originalPhase.sequences?.[seqIndex] || {};
            return {
              ...originalSeq, // Preserve all original sequence fields (id, sequence_id, dates, etc.)
              subject: seq.subject,
              wait_days: seq.wait_days,
              body: seq.body,
              type: seq.type,
            };
          }),
        };
      }),

      // Update schedules while preserving all original fields (id, outreach_end_date, created_at, etc.)
      schedules: [
        {
          ...(originalData.schedules?.[0] || {}), // Preserve all original fields
          start_date: formData.schedule.start_date,
          end_date: formData.schedule.end_date,
          sending_window_days: formData.schedule.sending_window.days,
          sending_window_time_range: (
            formData.schedule.sending_window.time_range || []
          ).join("–"),
          daily_send_limit: formData.schedule.daily_send_limit || 0,
          timezone: formData.schedule.timezone || "UTC",
        },
      ],

      // Update tracking while preserving all original fields (id, created_at, etc.)
      tracking: [
        {
          ...(originalData.tracking?.[0] || {}), // Preserve all original fields
          open_tracking: formData.tracking.open_tracking || false,
          click_tracking: formData.tracking.click_tracking || false,
          intent_classification:
            formData.tracking.intent_classification || false,
          reply_tracking: formData.tracking.reply_classification || false,
          bounce_tracking: formData.tracking.bounce_tracking || false,
        },
      ],

      // Preserve SMTP config (add form data if available)
      smtp_config: {
        ...(originalData.smtp_config || {}),
        ...(formData.smtp_config || {}),
      },

      // Preserve all other fields that aren't in the form
      // replyRules, personalization, etc. are automatically preserved by the spread operator
    };

    return payload;
  };
  useEffect(() => {
    if (!isEditing) {
      setEditingEmailBody({});
    }
  }, [isEditing]);
  const toggleEmailBodyEdit = (phaseIndex, emailIndex) => {
    const key = `${phaseIndex}-${emailIndex}`;
    setEditingEmailBody((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };
  // Updated campaign update handler
  const handleUpdateCampaign = async () => {
    if (!campaignData || !originalData) return;

    try {
      setLoading(true);
      const payload = preparePayloadForUpsert(campaignData, originalData);

      console.log("Sending payload:", payload); // For debugging

      const response = await axiosPublic.post("campaigns/upsert", payload);

      if (response.status !== 200) {
        throw new Error(response.data?.message || "Failed to update campaign");
      }

      await fetchCampaignData();
      setIsEditing(false);
      setError(null);
    } catch (err) {
      console.error("Update error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Alternative approach: Deep merge utility function
  const deepMerge = (target, source) => {
    const result = { ...target };

    for (const key in source) {
      if (
        source[key] &&
        typeof source[key] === "object" &&
        !Array.isArray(source[key])
      ) {
        result[key] = deepMerge(target[key] || {}, source[key]);
      } else {
        result[key] = source[key];
      }
    }

    return result;
  };

  const handleCampaignTypeChange = (type) => {
    if (!isEditing || !campaignData) return;
    setCampaignData((prev) => ({
      ...prev,
      campaign_types: {
        ...prev.campaign_types,
        [type]: {
          ...prev.campaign_types?.[type],
          enabled: !prev.campaign_types?.[type]?.enabled,
        },
      },
    }));
  };

  const handleDayChange = (day) => {
    if (!isEditing || !campaignData) return;
    setCampaignData((prev) => {
      const current = prev.schedule?.sending_window?.days || [];
      const updated = current.includes(day)
        ? current.filter((d) => d !== day)
        : [...current, day];
      return {
        ...prev,
        schedule: {
          ...prev.schedule,
          sending_window: {
            ...prev.schedule?.sending_window,
            days: updated,
          },
        },
      };
    });
  };

  const handlePhaseUpdate = (index, field, value) => {
    if (!campaignData) return;
    setCampaignData((prev) => {
      const phases = [...(prev.campaign_phases || [])];
      phases[index] = { ...phases[index], [field]: value };
      return { ...prev, campaign_phases: phases };
    });
  };

  const updateEmailInPhase = (phaseIndex, emailIndex, field, value) => {
    if (!campaignData) return;
    setCampaignData((prev) => {
      const phases = [...(prev.campaign_phases || [])];
      phases[phaseIndex].email_sequence[emailIndex] = {
        ...phases[phaseIndex].email_sequence[emailIndex],
        [field]: value,
      };
      return { ...prev, campaign_phases: phases };
    });
  };

  if (loading) {
    return (
      <div className="min-h-72 bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-200 border-t-[#0056D2] mx-auto mb-4"></div>
          <p className="text-gray-600 text-xs text-center">
            Loading campaign data...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-72 bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-red-200">
          <p className="text-red-600 text-xs mb-4 text-center">
            Error: {error}
          </p>
          <button
            onClick={() =>{
               fetchCampaignData();
                setError(null)}}
            className="w-full px-4 py-2 bg-[#0056D2] text-white text-xs rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!campaignData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <p className="text-gray-600 text-xs text-center">
            No campaign data available
          </p>
        </div>
      </div>
    );
  }

  // Function to render buttons based on status
  const renderActionButtons = () => {
    if (
      curStatus === "Campaign Outreach" &&
      (subStatus === "Cancelled" || subStatus === "Completed")
    ) {
      return null; // No buttons for Cancelled status
    }
    if (curStatus === "Campaign Strategy") {
      return (
        <div className="flex gap-3">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center px-4 py-2 text-xs font-medium text-white bg-[#0056D2] hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
            >
              <Edit3 className="h-4 w-4 mr-2" />
              Edit Campaign
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 text-xs font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateCampaign}
                className="px-4 py-2 text-xs font-medium text-white bg-[#0056D2] hover:bg-blue-700 rounded-lg transition-colors"
              >
                Save Changes
              </button>
            </div>
          )}
          <button
  onClick={handleStartCampagn}
  disabled={isStarting}
  className={`flex items-center px-4 py-2 text-xs font-medium rounded-lg transition-colors
    ${isStarting
      ? "bg-gray-400 cursor-not-allowed"
      : "text-white bg-[#0056D2] hover:bg-blue-700 cursor-pointer"
    }`}
>
  {isStarting ? "Starting..." : "Start Campaign"}
</button>

        </div>
      );
    } else if (curStatus === "Campaign Outreach") {
      return (
        <div className="flex gap-3">
          <button
            onClick={handleStopCampaign}
            className="flex items-center px-4 py-2 text-xs font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors cursor-pointer"
          >
            <Square className="h-4 w-4 mr-2" />
            Stop Campaign
          </button>
          {subStatus !== "Paused" ? (
            <button
              onClick={handlePauseCampaign}
              className="flex items-center px-4 py-2 text-xs font-medium text-white bg-yellow-600 hover:bg-yellow-700 rounded-lg transition-colors cursor-pointer"
            >
              <Pause className="h-4 w-4 mr-2" />
              Pause Campaign
            </button>
          ) : (
            <button
              onClick={handleModifiedDates}
              className="flex items-center px-4 py-2 text-xs font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors cursor-pointer"
            >
              <Play className="h-4 w-4 mr-2" />
              Resume Campaign
            </button>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Confirmation Popup */}
      <ConfirmationPopup
        isOpen={popup.isOpen}
        onClose={() => setPopup({ isOpen: false, message: "", title: "" })}
        campaignId={campaignData.campaign_id || ""}
        handleClick={(data) => handleResumeCampaign(data)}
      />

      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-full px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-sm font-bold text-gray-900">
                Campaign Settings
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Manage your email campaign configuration
              </p>
            </div>
            {renderActionButtons()}
          </div>
        </div>
      </div>

      <div className="flex gap-6 p-6">
        {/* Left Sidebar */}
        <div className="w-80 space-y-6">
          {/* Campaign Information */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="bg-[#0056D2] px-4 py-3 rounded-t-lg">
              <div className="flex items-center text-white">
                <Settings className="h-4 w-4 mr-2" />
                <h2 className="text-xs font-semibold">Campaign Information</h2>
              </div>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Campaign ID
                </label>
                <input
                  type="text"
                  value={campaignData.campaign_id || ""}
                  disabled
                  className="w-full px-2 py-1 border border-gray-300 bg-gray-50 text-gray-900 text-xs rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Campaign Name
                </label>
                <input
                  type="text"
                  value={campaignData.campaign_name || ""}
                  disabled
                  className="w-full px-2 py-1 border border-gray-300 bg-gray-50 text-gray-900 text-xs rounded-md"
                />
              </div>
            </div>
          </div>

          {/* Campaign Types */}
          {campaignData.campaign_types && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="bg-[#0056D2] px-4 py-3 rounded-t-lg">
                <div className="flex items-center text-white">
                  <Mail className="h-4 w-4 mr-2" />
                  <h2 className="text-xs font-semibold">Campaign Types</h2>
                </div>
              </div>
              <div className="p-4 space-y-3">
                {Object.entries(campaignData.campaign_types).map(
                  ([type, config]) => (
                    <div
                      key={type}
                      className="flex items-center justify-between"
                    >
                      <span className="text-xs text-gray-700 font-medium">
                        {config.label || type}
                      </span>
                      <input
                        type="checkbox"
                        checked={config.enabled || false}
                        onChange={() => handleCampaignTypeChange(type)}
                        disabled={!isEditing}
                        className="h-3 w-3 text-[#0056D2] focus:ring-[#0056D2] border-gray-300 rounded"
                      />
                    </div>
                  )
                )}
              </div>
            </div>
          )}
          {/*  
          {campaignData.schedule && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="bg-[#0056D2] px-4 py-3 rounded-t-lg">
                <div className="flex items-center text-white">
                  <Calendar className="h-4 w-4 mr-2" />
                  <h2 className="text-xs font-semibold">Schedule</h2>
                </div>
              </div>
              <div className="p-4 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={campaignData.schedule.start_date || ''}
                      onChange={(e) => setCampaignData(prev => ({
                        ...prev,
                        schedule: { ...prev.schedule, start_date: e.target.value }
                      }))}
                      disabled={!isEditing}
                      className={`w-full px-2 py-1 border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">End Date</label>
                    <input
                      type="date"
                      value={campaignData.schedule.end_date || ''}
                      onChange={(e) => setCampaignData(prev => ({
                        ...prev,
                        schedule: { ...prev.schedule, end_date: e.target.value }
                      }))}
                      disabled={!isEditing}
                      className={`w-full px-2 py-1 border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
                    />
                  </div>
                </div>
               
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Sending Days</label>
                  <div className="grid grid-cols-2 gap-2">
                    {allDays.map((day) => (
                      <label key={day} className="flex items-center text-xs text-gray-700">
                        <input
                          type="checkbox"
                          checked={(campaignData?.schedule?.sending_window?.days || []).includes(day)}
                          onChange={() => handleDayChange(day)}
                          disabled={!isEditing}
                          className="h-3 w-3 text-[#0056D2] focus:ring-[#0056D2] border-gray-300 rounded mr-2"
                        />
                        {day.substring(0, 3)}
                      </label>
                    ))}
                  </div>
                </div>
               
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">From</label>
                    <input
                      type="time"
                      value={campaignData?.schedule?.sending_window?.time_range?.[0] || ''}
                      onChange={(e) => setCampaignData(prev => ({
                        ...prev,
                        schedule: {
                          ...prev.schedule,
                          sending_window: {
                            ...prev.schedule.sending_window,
                            time_range: [e.target.value, prev.schedule.sending_window.time_range?.[1] || '']
                          }
                        }
                      }))}
                      disabled={!isEditing}
                      className={`w-full px-2 py-1 border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">To</label>
                    <input
                      type="time"
                      value={campaignData?.schedule?.sending_window?.time_range?.[1] || ''}
                      onChange={(e) => setCampaignData(prev => ({
                        ...prev,
                        schedule: {
                          ...prev.schedule,
                          sending_window: {
                            ...prev.schedule.sending_window,
                            time_range: [prev.schedule.sending_window.time_range?.[0] || '', e.target.value]
                          }
                        }
                      }))}
                      disabled={!isEditing}
                      className={`w-full px-2 py-1 border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
                    />
                  </div>
                </div>
               
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Daily Send Limit</label>
                  <input
                    type="number"
                    value={campaignData.schedule.daily_send_limit || 0}
                    onChange={(e) => setCampaignData(prev => ({
                      ...prev,
                      schedule: { ...prev.schedule, daily_send_limit: parseInt(e.target.value) || 0 }
                    }))}
                    disabled={!isEditing}
                    className={`w-full px-2 py-1 border border-gray-300 ${isEditing ? 'bg-white' : 'bg-gray-50'} text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
                  />
                </div>
              </div>
            </div>
          )} */}

          {campaignData.schedule && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="bg-[#0056D2] px-4 py-3 rounded-t-lg">
                <div className="flex items-center text-white">
                  <Calendar className="h-4 w-4 mr-2" />
                  <h2 className="text-xs font-semibold">Schedule</h2>
                </div>
              </div>
              <div className="p-4 space-y-4">
                {(Object.keys(validationErrors).length > 0 ||
                  Object.keys(validationWarnings).length > 0) && (
                  <div className="mb-4 space-y-2">
                    {Object.entries(validationErrors).map(([key, message]) => (
                      <div
                        key={key}
                        className="bg-red-50 border-l-4 border-red-500 p-3 rounded-r-md"
                      >
                        <div className="flex items-start">
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-xs font-medium text-red-800">
                              {message}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}

                    {Object.entries(validationWarnings).map(
                      ([key, message]) => (
                        <div
                          key={key}
                          className="bg-yellow-50 border-l-4 border-yellow-500 p-3 rounded-r-md"
                        >
                          <div className="flex items-start">
                            <AlertCircle className="h-4 w-4 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-xs font-medium text-yellow-800">
                                {message}
                              </p>
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={campaignData.schedule.start_date || ""}
                      onChange={(e) => {
                        setCampaignData((prev) => ({
                          ...prev,
                          schedule: {
                            ...prev.schedule,
                            start_date: e.target.value,
                          },
                        }));
                        if (validationErrors.start_date) {
                          setValidationErrors((prev) => {
                            const newErrors = { ...prev };
                            delete newErrors.start_date;
                            return newErrors;
                          });
                        }
                      }}
                      disabled={!isEditing}
                      className={`w-full px-2 py-1 border ${
                        validationErrors.start_date
                          ? "border-red-500"
                          : "border-gray-300"
                      } ${
                        isEditing ? "bg-white" : "bg-gray-50"
                      } text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
                    />
                    {validationErrors.start_date && (
                      <p className="text-xs text-red-500 mt-1">
                        {validationErrors.start_date}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      End Date
                    </label>
                    <input
                      type="date"
                      value={campaignData.schedule.end_date || ""}
                      onChange={(e) => {
                        setCampaignData((prev) => ({
                          ...prev,
                          schedule: {
                            ...prev.schedule,
                            end_date: e.target.value,
                          },
                        }));
                        if (validationErrors.end_date) {
                          setValidationErrors((prev) => {
                            const newErrors = { ...prev };
                            delete newErrors.end_date;
                            return newErrors;
                          });
                        }
                      }}
                      disabled={!isEditing}
                      className={`w-full px-2 py-1 border ${
                        validationErrors.end_date
                          ? "border-red-500"
                          : "border-gray-300"
                      } ${
                        isEditing ? "bg-white" : "bg-gray-50"
                      } text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
                    />
                    {validationErrors.end_date && (
                      <p className="text-xs text-red-500 mt-1">
                        {validationErrors.end_date}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">
                    Sending Days
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {allDays.map((day) => (
                      <label
                        key={day}
                        className="flex items-center text-xs text-gray-700"
                      >
                        <input
                          type="checkbox"
                          checked={(
                            campaignData?.schedule?.sending_window?.days || []
                          ).includes(day)}
                          onChange={() => {
                            handleDayChange(day);
                            if (validationErrors.sending_days) {
                              setValidationErrors((prev) => {
                                const newErrors = { ...prev };
                                delete newErrors.sending_days;
                                return newErrors;
                              });
                            }
                          }}
                          disabled={!isEditing}
                          className="h-3 w-3 text-[#0056D2] focus:ring-[#0056D2] border-gray-300 rounded mr-2"
                        />
                        {day.substring(0, 3)}
                      </label>
                    ))}
                  </div>
                  {validationErrors.sending_days && (
                    <p className="text-xs text-red-500 mt-1">
                      {validationErrors.sending_days}
                    </p>
                  )}
                  {validationWarnings.sending_days &&
                    !validationErrors.sending_days && (
                      <p className="text-xs text-yellow-600 mt-1">
                        {validationWarnings.sending_days}
                      </p>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      From
                    </label>
                    <input
                      type="time"
                      value={
                        campaignData?.schedule?.sending_window
                          ?.time_range?.[0] || ""
                      }
                      onChange={(e) =>
                        setCampaignData((prev) => ({
                          ...prev,
                          schedule: {
                            ...prev.schedule,
                            sending_window: {
                              ...prev.schedule.sending_window,
                              time_range: [
                                e.target.value,
                                prev.schedule.sending_window.time_range?.[1] ||
                                  "",
                              ],
                            },
                          },
                        }))
                      }
                      disabled={!isEditing}
                      className={`w-full px-2 py-1 border border-gray-300 ${
                        isEditing ? "bg-white" : "bg-gray-50"
                      } text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      To
                    </label>
                    <input
                      type="time"
                      value={
                        campaignData?.schedule?.sending_window
                          ?.time_range?.[1] || ""
                      }
                      onChange={(e) => {
                        setCampaignData((prev) => ({
                          ...prev,
                          schedule: {
                            ...prev.schedule,
                            sending_window: {
                              ...prev.schedule.sending_window,
                              time_range: [
                                prev.schedule.sending_window.time_range?.[0] ||
                                  "",
                                e.target.value,
                              ],
                            },
                          },
                        }));
                        if (validationWarnings.sending_time) {
                          setValidationWarnings((prev) => {
                            const newWarnings = { ...prev };
                            delete newWarnings.sending_time;
                            return newWarnings;
                          });
                        }
                      }}
                      disabled={!isEditing}
                      className={`w-full px-2 py-1 border ${
                        validationWarnings.sending_time
                          ? "border-yellow-500"
                          : "border-gray-300"
                      } ${
                        isEditing ? "bg-white" : "bg-gray-50"
                      } text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
                    />
                    {validationWarnings.sending_time && (
                      <p className="text-xs text-yellow-600 mt-1">
                        {validationWarnings.sending_time}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Daily Send Limit
                  </label>
                  <input
                    type="number"
                    value={campaignData.schedule.daily_send_limit || 0}
                    onChange={(e) =>
                      setCampaignData((prev) => ({
                        ...prev,
                        schedule: {
                          ...prev.schedule,
                          daily_send_limit: parseInt(e.target.value) || 0,
                        },
                      }))
                    }
                    disabled={!isEditing}
                    className={`w-full px-2 py-1 border border-gray-300 ${
                      isEditing ? "bg-white" : "bg-gray-50"
                    } text-gray-900 text-xs rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tracking */}
          {campaignData.tracking && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="bg-[#0056D2] px-4 py-3 rounded-t-lg">
                <div className="flex items-center text-white">
                  <Activity className="h-4 w-4 mr-2" />
                  <h2 className="text-xs font-semibold">Tracking Options</h2>
                </div>
              </div>
              <div className="p-4 space-y-3">
                {[
                  { key: "open_tracking", label: "Track Opens" },
                  { key: "click_tracking", label: "Track Clicks" },
                  {
                    key: "intent_classification",
                    label: "Intent Classification",
                  },
                  {
                    key: "reply_classification",
                    label: "Reply Classification",
                  },
                  { key: "bounce_tracking", label: "Bounce Tracking" },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between"
                  >
                    <span className="text-xs text-gray-700 font-medium">
                      {item.label}
                    </span>
                    <input
                      type="checkbox"
                      checked={campaignData.tracking[item.key] || false}
                      onChange={(e) =>
                        setCampaignData((prev) => ({
                          ...prev,
                          tracking: {
                            ...prev.tracking,
                            [item.key]: e.target.checked,
                          },
                        }))
                      }
                      disabled={!isEditing}
                      className="h-3 w-3 text-[#0056D2] focus:ring-[#0056D2] border-gray-300 rounded"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Target Audience */}
          {campaignData.target_audience && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="bg-[#0056D2] px-4 py-3 rounded-t-lg">
                <div className="flex items-center text-white">
                  <Target className="h-4 w-4 mr-2" />
                  <h2 className="text-xs font-semibold">Target Audience</h2>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Industries */}
                  <div>
                    <h3 className="text-xs font-semibold text-gray-900 mb-3">
                      Industries
                    </h3>
                    <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-md p-3 bg-gray-50">
                      {(campaignData.target_audience.industry || []).length >
                      0 ? (
                        (campaignData.target_audience.industry || []).map(
                          (industry, index) => (
                            <div
                              key={index}
                              className="text-xs text-gray-700 py-1 border-b border-gray-100 last:border-b-0"
                            >
                              {industry}
                            </div>
                          )
                        )
                      ) : (
                        <p className="text-xs text-gray-500 italic">
                          No industries specified
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Locations */}
                  <div>
                    <h3 className="text-xs font-semibold text-gray-900 mb-3">
                      Locations
                    </h3>
                    <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-md p-3 bg-gray-50">
                      {(campaignData.target_audience.locations || []).length >
                      0 ? (
                        (campaignData.target_audience.locations || []).map(
                          (location, index) => (
                            <div
                              key={index}
                              className="text-xs text-gray-700 py-1 border-b border-gray-100 last:border-b-0"
                            >
                              {location}
                            </div>
                          )
                        )
                      ) : (
                        <p className="text-xs text-gray-500 italic">
                          No locations specified
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Roles */}
                  <div>
                    <h3 className="text-xs font-semibold text-gray-900 mb-3">
                      Roles
                    </h3>
                    <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-md p-3 bg-gray-50">
                      {(campaignData.target_audience.roles || []).length > 0 ? (
                        (campaignData.target_audience.roles || []).map(
                          (role, index) => (
                            <div
                              key={index}
                              className="text-xs text-gray-700 py-1 border-b border-gray-100 last:border-b-0"
                            >
                              {role}
                            </div>
                          )
                        )
                      ) : (
                        <p className="text-xs text-gray-500 italic">
                          No roles specified
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Campaign Phases */}
          {campaignData.campaign_phases && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="bg-[#0056D2] px-4 py-3 rounded-t-lg">
                <h2 className="text-xs font-semibold text-white">
                  Campaign Phases
                </h2>
              </div>
              <div className="p-3 h-[105vh] overflow-y-auto">
                <div className="space-y-6">
                  {campaignData.campaign_phases.map((phase, phaseIndex) => (
                    <div
                      key={phaseIndex}
                      className="border border-gray-200 rounded-lg overflow-hidden"
                    >
                      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">
                              Phase Name
                            </label>
                            <input
                              type="text"
                              value={phase.name || ""}
                              onChange={(e) =>
                                handlePhaseUpdate(
                                  phaseIndex,
                                  "name",
                                  e.target.value
                                )
                              }
                              disabled={!isEditing}
                              className={`w-full px-2 py-1 text-xs border border-gray-300 ${
                                isEditing ? "bg-white" : "bg-gray-100"
                              } text-gray-900 rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">
                              Description
                            </label>
                            <input
                              type="text"
                              value={phase.description || ""}
                              onChange={(e) =>
                                handlePhaseUpdate(
                                  phaseIndex,
                                  "description",
                                  e.target.value
                                )
                              }
                              disabled={!isEditing}
                              className={`w-full px-2 py-1 text-xs border border-gray-300 ${
                                isEditing ? "bg-white" : "bg-gray-100"
                              } text-gray-900 rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">
                              Duration (Days)
                            </label>
                            <input
                              type="number"
                              value={phase.duration_days || 0}
                              disabled
                              className="w-full px-2 py-1 text-xs border border-gray-300 bg-gray-100 text-gray-900 rounded-md"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="text-xs font-medium text-gray-900 mb-3">
                          Email Sequence
                        </h4>
                        <div className="space-y-4">
                          {(phase.email_sequence || []).map(
                            (email, emailIdx) => (
                              <div
                                key={emailIdx}
                                className="bg-gray-50 border border-gray-200 rounded-md p-4"
                              >
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                  <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">
                                      Subject Line
                                    </label>
                                    <input
                                      type="text"
                                      value={email.subject || ""}
                                      onChange={(e) =>
                                        updateEmailInPhase(
                                          phaseIndex,
                                          emailIdx,
                                          "subject",
                                          e.target.value
                                        )
                                      }
                                      disabled={!isEditing}
                                      className={`w-full px-2 py-1 text-xs border border-gray-300 ${
                                        isEditing ? "bg-white" : "bg-gray-100"
                                      } text-gray-900 rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent`}
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">
                                      Wait Days
                                    </label>
                                    <input
                                      type="number"
                                      value={email.wait_days || 0}
                                      disabled
                                      className="w-full px-2 py-1 text-xs border border-gray-300 bg-gray-100 text-gray-900 rounded-md"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">
                                      Type
                                    </label>
                                    <input
                                      type="text"
                                      value={email.type || ""}
                                      disabled
                                      className="w-full px-2 py-1 text-xs border border-gray-300 bg-gray-100 text-gray-900 rounded-md"
                                    />
                                  </div>
                                </div>
                                <div>
                                  <div className="flex items-center justify-between mb-1">
                                    <label className="block text-xs font-medium text-gray-700">
                                      Email Body
                                    </label>
                                    {/* {isEditing && (
                                      <button
                                        onClick={() =>
                                          toggleEmailBodyEdit(
                                            phaseIndex,
                                            emailIdx
                                          )
                                        }
                                        className="text-xs text-[#0056D2] hover:text-blue-700 font-medium flex items-center gap-1"
                                      >
                                        {editingEmailBody[
                                          `${phaseIndex}-${emailIdx}`
                                        ] ? (
                                          <>
                                            <svg
                                              className="w-3 h-3"
                                              fill="none"
                                              stroke="currentColor"
                                              viewBox="0 0 24 24"
                                            >
                                              <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M5 13l4 4L19 7"
                                              />
                                            </svg>
                                            Done
                                          </>
                                        ) : (
                                          <>
                                            <svg
                                              className="w-3 h-3"
                                              fill="none"
                                              stroke="currentColor"
                                              viewBox="0 0 24 24"
                                            >
                                              <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                              />
                                            </svg>
                                            Edit
                                          </>
                                        )}
                                      </button>
                                    )} */}

                                    <div className="flex items-center gap-2">
                                      {isEditing && (
                                        <>
                                          {/* Single Edit/Done toggle button */}
                                          {/* <button
                                            onClick={() =>
                                              toggleEmailBodyEdit(
                                                phaseIndex,
                                                emailIdx
                                              )
                                            }
                                            className="text-xs text-[#0056D2] hover:text-blue-700 font-medium flex items-center gap-1"
                                          >
                                            {editingEmailBody[
                                              `${phaseIndex}-${emailIdx}`
                                            ] ? (
                                              <>
                                                <svg
                                                  className="w-3 h-3"
                                                  fill="none"
                                                  stroke="currentColor"
                                                  viewBox="0 0 24 24"
                                                >
                                                  <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M5 13l4 4L19 7"
                                                  />
                                                </svg>
                                                Done
                                              </>
                                            ) : (
                                              <>
                                                <svg
                                                  className="w-3 h-3"
                                                  fill="none"
                                                  stroke="currentColor"
                                                  viewBox="0 0 24 24"
                                                >
                                                  <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                  />
                                                </svg>
                                                Edit
                                              </>
                                            )}
                                          </button> */}

                                          {/* Rephrase button */}
                                          <button
                                            onClick={() =>
                                              setRephrasePopup({
                                                isOpen: true,
                                                body: email.body,
                                                phaseIndex,
                                                emailIndex: emailIdx,
                                              })
                                            }
                                            className="text-xs flex gap-1 items-center text-blue-600 hover:text-blue-800 font-medium"
                                          >
                                            <svg
                                                  className="w-3 h-3"
                                                  fill="none"
                                                  stroke="currentColor"
                                                  viewBox="0 0 24 24"
                                                >
                                                  <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                  />
                                                </svg>
                                            Rephrase
                                          </button>
                                        </>
                                      )}
                                    </div>
                                  </div>

                                  {editingEmailBody[
                                    `${phaseIndex}-${emailIdx}`
                                  ] ? (
                                    <>
                                      <ReactQuill
                                        value={email.body || ""}
                                        onChange={(value) =>
                                          updateEmailInPhase(
                                            phaseIndex,
                                            emailIdx,
                                            "body",
                                            value
                                          )
                                        }
                                        theme="snow"
                                        className="w-full px-2 py-1 text-xs border border-gray-300 bg-white text-gray-900 rounded-md focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                                      />
                                    </>
                                  ) : (
                                    <div
                                      className="w-full px-2 py-1 text-xs border border-gray-300 bg-gray-100 text-gray-900 rounded-md min-h-[6rem] overflow-y-auto"
                                      dangerouslySetInnerHTML={{
                                        __html:
                                          email.body ||
                                          '<p class="text-gray-500"> mail format not available.</p>',
                                      }}
                                    />
                                  )}
                                </div>
                              </div>
                            )
                          )}
                          {(!phase.email_sequence ||
                            phase.email_sequence.length === 0) && (
                            <div className="text-center py-8 text-gray-500">
                              <p className="text-xs">
                                No email sequences defined for this phase
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  {(!campaignData.campaign_phases ||
                    campaignData.campaign_phases.length === 0) && (
                    <div className="text-center py-12 text-gray-500">
                      <p className="text-xs">No campaign phases configured</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <RephrasePopup
        isOpen={rephrasePopup.isOpen}
        onClose={() =>
          setRephrasePopup({
            isOpen: false,
            body: "",
            phaseIndex: null,
            emailIndex: null,
          })
        }
        emailBody={rephrasePopup.body}
        phaseIndex={rephrasePopup.phaseIndex}
        onSubmit={(newBody) => {
          updateEmailInPhase(
            rephrasePopup.phaseIndex,
            rephrasePopup.emailIndex,
            "body",
            newBody
          );
        }}
      />

      {feedback && <FeedBackForm onSkip={handleSkip} onSubmit={handleSubmit} />}
    </div>
  );
};

export default EmailCampaignSettings;
