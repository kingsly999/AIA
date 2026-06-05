// import React, { useState, useEffect } from 'react';
// import { User, Mail, Send, Eye, MousePointer, MessageCircle, Calendar, Search, Filter, Activity, ExternalLink } from 'lucide-react';
// import { axiosPublic } from '@/app/api/constant';
// import { toast } from 'react-toastify';

// const CampaignTrackersDashboard = ({ execId,curStatus }) => {
//   const [campaignData, setCampaignData] = useState(null);
//   const [trackers, setTrackers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filterBy, setFilterBy] = useState('all');

//   useEffect(() => {
//     fetchCampaignData();
//   }, [curStatus]);

//   const fetchCampaignData = async () => {
//     setLoading(true);
//     try {
//       // Replace with your actual API endpoint
//       const response = await axiosPublic.get(`v1/campaign-leads/tracker/${execId}`);
//       const data = response.data;
//       setCampaignData(data.campaign);
//       setTrackers(data.trackers.campaign || []);
//     } catch (err) {
//       setError(err.response?.data?.error || "Error while fetching campaign data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filteredTrackers = trackers.filter(tracker => {
//     const matchesSearch =
//       tracker.lead_info?.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       tracker.lead_info?.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       tracker.lead_info?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       tracker.campaignId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       tracker.status?.toLowerCase().includes(searchTerm.toLowerCase());

//     const matchesFilter =
//       filterBy === 'all' ||
//       (filterBy === 'sent' && tracker.status === 'sent') ||
//       (filterBy === 'pending' && tracker.status === 'pending') ||
//       (filterBy === 'opened' && parseInt(tracker.open_count) > 0) ||
//       (filterBy === 'clicked' && parseInt(tracker.click_count) > 0) ||
//       (filterBy === 'replied' && parseInt(tracker.reply_count) > 0);

//     return matchesSearch && matchesFilter;
//   });


//   async function getChats(tracker) {
//     try {
//       const json = {
//         "thread_id":tracker.thread_id,
//         "track_id": tracker.trackId,
//         "campaign_id": tracker.campaignId,
//         "execution_id": execId
//       }
//       const response = await axiosPublic.post(`tracking/search`,json);
//       console.log("Chats fetched:", response.data);
//     } catch (err) {
//       console.error("Error fetching chats:", err);
//       toast.error("Error fetching chats");
//     }
//   }

//   // Format date for display
//   const formatDate = (dateString) => {
//     if (!dateString) return '-';
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   // Get status badge color
//   const getStatusBadgeColor = (status) => {
//     switch (status.toLowerCase()) {
//       case 'sent':
//         return 'bg-green-100 text-green-800';
//       case 'pending':
//         return 'bg-yellow-100 text-yellow-800';
//       case 'failed':
//         return 'bg-red-100 text-red-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };

//   if (loading) {
//     return (
//       <div className="h-52 bg-white flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0056D2] mx-auto"></div>
//           <p className="text-sm text-black mt-2">Loading campaign data...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="h-52 bg-white flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-sm text-red-500">Error: {error}</p>
//           <button
//             onClick={fetchCampaignData}
//             className="mt-2 px-3 py-1 bg-[#0056D2] text-white text-sm rounded hover:bg-blue-700 transition-colors"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-3">
//       {/* Campaign Header */}
//       {campaignData && (
//         <div className="bg-white rounded border p-4 mb-4">
//           <div className="flex items-center justify-between mb-2">
//             <h1 className="text-lg font-semibold text-black flex items-center">
//               <Activity className="h-5 w-5 text-[#0056D2] mr-2" />
//               {campaignData.campaign_name}
//             </h1>
//             <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${
//               campaignData.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
//             }`}>
//               {campaignData.status}
//             </span>
//           </div>
//           <div className="text-sm text-gray-600">
//             <p>Campaign ID: {campaignData.campaign_id}</p>
//             <p>Execution ID: {campaignData.execution_id}</p>
//           </div>
//         </div>
//       )}

//       {/* Dashboard Header */}
//       <div className="mb-3">
//         <div className='flex justify-between'>
//           <h1 className="text-sm text-black mb-3">Campaign Trackers Dashboard</h1>
//           <h1 className='text-xs text-black'>Total Trackers: {trackers.length}</h1>
//         </div>
//         <div className="flex flex-col sm:flex-row gap-2 mb-3">
//           {/* Search */}
//           <div className="relative flex-1">
//             <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 h-3 w-3" />
//             <input
//               type="text"
//               placeholder="Search trackers..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full text-black pl-7 pr-3 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:border-[#0056D2] focus:ring-1 focus:ring-[#0056D2]"
//             />
//           </div>
         
//           {/* Filter */}
//           <div className="relative">
//             <Filter className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 h-3 w-3" />
//             <select
//               value={filterBy}
//               onChange={(e) => setFilterBy(e.target.value)}
//               className="pl-7 text-black pr-6 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:border-[#0056D2] focus:ring-1 focus:ring-[#0056D2] bg-white"
//             >
//               <option value="all">All Trackers</option>
//               <option value="sent">Sent</option>
//               <option value="pending">Pending</option>
//               <option value="opened">Opened</option>
//               <option value="clicked">Clicked</option>
//               <option value="replied">Replied</option>
//             </select>
//           </div>
//           <div>
//             <button className='btn bg-blue-500 px-4 py-1 rounded-xl text-sm cursor-pointer text-white' onClick={()=>fetchCampaignData()}>Refresh</button>
//           </div>
//         </div>
//       </div>

//       {/* Table with fixed height and scroll */}
//       {filteredTrackers.length === 0 ? (
//         <div className="bg-white rounded border p-4 text-center">
//           <p className="text-xs text-gray-500">No trackers found matching your criteria</p>
//         </div>
//       ) : (
//         <div className="bg-white rounded border overflow-hidden h-[75vh]">
//           <div className="overflow-auto h-full">
//             <table className="w-full">
//               <thead className="bg-gray-50 border-b sticky top-0">
//                 <tr>
//                   <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
//                   <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
//                   <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
//                   <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
//                   <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Phase/Seq</th>
//                   <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Opens</th>
//                   <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Clicks</th>
//                   <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Replies</th>
//                   <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Chats</th>
//                   <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
//                   <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Updated</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {filteredTrackers.map((tracker, index) => (
//                   <tr key={tracker.tracker_id} className="hover:bg-gray-50 transition-colors">
//                     <td className="px-3 py-2 whitespace-nowrap">
//                       <div className="flex items-center">
//                         <div className="w-6 h-6 bg-[#0056D2] rounded-full flex items-center justify-center mr-2">
//                           <User className="h-3 w-3 text-white" />
//                         </div>
//                         <div className="text-xs font-medium text-gray-900">
//                           {tracker.lead_info?.first_name} {tracker.lead_info?.last_name}
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-3 py-2">
//                       {tracker.lead_info?.email ? (
//                         <div className="flex items-center">
//                           <Mail className="h-3 w-3 text-[#0056D2] mr-1" />
//                           <div className="text-xs text-gray-900 truncate max-w-[150px]" title={tracker.lead_info.email}>
//                             {tracker.lead_info.email}
//                           </div>
//                         </div>
//                       ) : (
//                         <span className="text-xs text-gray-400">-</span>
//                       )}
//                     </td>
//                     <td className="px-3 py-2 whitespace-nowrap">
//                       <span className={`inline-flex px-1.5 py-0.5 text-xs font-medium rounded ${getStatusBadgeColor(tracker.status)}`}>
//                         {tracker.status}
//                       </span>
//                     </td>
//                     <td className="px-3 py-2 whitespace-nowrap">
//                       <div className="flex items-center">
//                         <Send className="h-3 w-3 text-[#0056D2] mr-1" />
//                         <div className="text-xs text-gray-900">{tracker.trackerType}</div>
//                       </div>
//                     </td>
//                     <td className="px-3 py-2 whitespace-nowrap">
//                       <div className="text-xs text-gray-900">
//                         {tracker.phaseId} / {tracker.seqId}
//                       </div>
//                     </td>
//                     <td className="px-3 py-2 whitespace-nowrap text-center">
//                       <div className="flex items-center justify-center">
//                         <Eye className="h-3 w-3 text-[#0056D2] mr-1" />
//                         <span className="text-xs font-medium text-gray-900">{tracker.open_count}</span>
//                       </div>
//                     </td>
//                     <td className="px-3 py-2 whitespace-nowrap text-center">
//                       <div className="flex items-center justify-center">
//                         <MousePointer className="h-3 w-3 text-[#0056D2] mr-1" />
//                         <span className="text-xs font-medium text-gray-900">{tracker.click_count}</span>
//                       </div>
//                     </td>
//                     <td className="px-3 py-2 whitespace-nowrap text-center">
//                       <div className="flex items-center justify-center">
//                         <MessageCircle className="h-3 w-3 text-[#0056D2] mr-1" />
//                         <span className="text-xs font-medium text-gray-900">{tracker.reply_count}</span>
//                       </div>
//                     </td>
//                     <td className="px-3 py-2 whitespace-nowrap text-center">
//                       <div className="flex items-center justify-center"> 
//                         <button className="inline-flex items-center px-2 py-1 border border-[#0056D2] text-[#0056D2] hover:bg-[#0056D2] hover:text-white text-xs rounded transition-colors" onClick={()=>{getChats(tracker)}}>
//                           <ExternalLink className="h-3 w-3" /> Open
//                         </button>
//                       </div>
//                     </td>
//                     <td className="px-3 py-2 whitespace-nowrap">
//                       <div className="flex items-center">
//                         <Calendar className="h-3 w-3 text-[#0056D2] mr-1" />
//                         <div className="text-xs text-gray-900">{formatDate(tracker.created_at)}</div>
//                       </div>
//                     </td>
//                     <td className="px-3 py-2 whitespace-nowrap">
//                       <div className="flex items-center">
//                         <Calendar className="h-3 w-3 text-[#0056D2] mr-1" />
//                         <div className="text-xs text-gray-900">{formatDate(tracker.updated_at)}</div>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CampaignTrackersDashboard;

"use client"
import React, { useState, useEffect } from 'react';
import { User, Mail, Send, Eye, MousePointer, MessageCircle, Calendar, Search, Filter, Activity, ExternalLink, Users, Target, Repeat, X, Inbox, AlertCircle, Check, ChevronDown, ChevronRight, Layers } from 'lucide-react';
import { axiosPublic } from '@/app/api/constant';
import { toast } from 'react-toastify';

// Email List Popup Component
const EmailListPopup = ({ isOpen, onClose, emails, contactName, loading }) => {
  if (!isOpen) return null;

  // Function to sanitize HTML content if needed (basic implementation)
  const sanitizeHTML = (htmlString) => {
    // You might want to use a more robust HTML sanitizer like DOMPurify in production
    return htmlString;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-[#0056D2] px-6 py-4 flex justify-between items-center">
          <div className="flex items-center text-white">
            <Inbox className="h-5 w-5 mr-2" />
            <h3 className="text-lg font-semibold">Email Conversation</h3>
            {contactName && (
              <span className="ml-3 text-blue-100 text-sm">({contactName})</span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-200 border-t-[#0056D2] mx-auto mb-4"></div>
                <p className="text-sm text-gray-600">Loading emails...</p>
              </div>
            </div>
          ) : (
            <>
              {/* Check if emails contains HTML content */}
              {emails && typeof emails === 'string' ? (
                // If emails is an HTML string, render it directly
                <div 
                  className="email-html-content"
                  dangerouslySetInnerHTML={{ __html: sanitizeHTML(emails) }}
                  style={{
                    padding: '10px',
                    // fontFamily: 'Arial, sans-serif'
                  }}
                />
              ) : emails && emails.htmlContent ? (
                // If emails object has htmlContent property
                <div 
                  className="email-html-content"
                  dangerouslySetInnerHTML={{ __html: sanitizeHTML(emails.htmlContent) }}
                  style={{
                    padding: '0',
                    // fontFamily: 'Arial, sans-serif'
                  }}
                />
              ) : (
                // Fallback: Display structured data as before
                <>
                  {/* Gmail Emails */}
                  {emails?.gmailReplies && emails.gmailReplies.length > 0 && (
                    <div className="mb-6 p-6">
                      <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
                        <Mail className="h-4 w-4 text-[#0056D2] mr-2" />
                        Gmail Emails ({emails.gmailReplies.length})
                      </h4>
                      <div className="space-y-3">
                        {emails.gmailReplies.map((email, index) => (
                          <div
                            key={email.id || index}
                            className="border rounded-lg p-4 border-gray-200 bg-white"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center">
                                <Mail className="h-4 w-4 text-[#0056D2]" />
                                <div className="ml-2">
                                  <h5 className="text-sm font-medium text-gray-900">
                                    {email.subject || 'No Subject'}
                                  </h5>
                                  <p className="text-xs text-gray-600">From: {email.from || 'Unknown'}</p>
                                </div>
                              </div>
                            </div>
                            
                            <div className="mb-3">
                              <p className="text-sm text-gray-700">
                                {email.snippet && email.snippet.length > 400 
                                  ? email.snippet.substring(0, 400) + '...' 
                                  : email.snippet || ''}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Outlook Emails */}
                  {emails?.outlookReplies && emails.outlookReplies.length > 0 && (
                    <div className="mb-6 p-6">
                      <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
                        <Mail className="h-4 w-4 text-[#0056D2] mr-2" />
                        Outlook Emails ({emails.outlookReplies.length})
                      </h4>
                      <div className="space-y-3">
                        {emails.outlookReplies.map((email, index) => (
                          <div
                            key={email.id || index}
                            className="border rounded-lg p-4 border-gray-200 bg-white"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center">
                                <Mail className="h-4 w-4 text-[#0056D2]" />
                                <div className="ml-2">
                                  <h5 className="text-sm font-medium text-gray-900">
                                    {email.subject || 'No Subject'}
                                  </h5>
                                  <p className="text-xs text-gray-600">From: {email.from || 'Unknown'}</p>
                                </div>
                              </div>
                            </div>
                            
                            <div className="mb-3">
                              <p className="text-sm text-gray-700">
                                {email.snippet && email.snippet.length > 400 
                                  ? email.snippet.substring(0, 400) + '...' 
                                  : email.snippet || ''}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* No Emails Found */}
                  {(!emails?.gmailReplies || emails.gmailReplies.length === 0) && 
                   (!emails?.outlookReplies || emails.outlookReplies.length === 0) &&
                   !emails?.htmlContent && typeof emails !== 'string' && (
                    <div className="text-center py-12 p-6">
                      <Mail className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No Emails Found</h3>
                      <p className="text-sm text-gray-600">
                        No email conversations are available for this contact.
                      </p>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const CampaignTrackersDashboard = ({ execId, curStatus }) => {
  const [campaignData, setCampaignData] = useState(null);
  const [allTrackers, setAllTrackers] = useState({
    campaign: [],
    outreach: [],
    followup: []
  });
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all');
  const [activeTab, setActiveTab] = useState('campaign');
 
  // New state for expanded groups
  const [expandedGroups, setExpandedGroups] = useState(new Set());
 
  // Email popup state
  const [emailPopup, setEmailPopup] = useState({
    isOpen: false,
    emails: null,
    contactName: '',
    loading: false
  });
 
  useEffect(() => {
    fetchCampaignData();
  }, [curStatus]);
 
 const fetchCampaignData = async () => {
  setLoading(true);
  try {
    const response = await axiosPublic.get(`v1/campaign-leads/tracker/${execId}`);
    const data = response.data;
    setCampaignData(data.campaign);
    setAllTrackers(data.trackers);
    setSummary(data.summary);
   
    // Set active tab to the first non-empty tracker type
    let defaultTab = null;
    if (data.trackers.campaign.length > 0) {
      defaultTab = 'campaign';
      setActiveTab('campaign');
    } else if (data.trackers.outreach.length > 0) {
      defaultTab = 'outreach';
      setActiveTab('outreach');
    } else if (data.trackers.followup.length > 0) {
      defaultTab = 'followup';
      setActiveTab('followup');
    }
 
    // 👇 Expand the first group of the default tab
    if (defaultTab) {
      const groups = groupTrackersByPhaseAndSeq(data.trackers[defaultTab]);
      if (groups.length > 0) {
        setExpandedGroups(new Set([groups[0].groupKey]));
      }
    }
 
  } catch (err) {
    setError(err.response?.data?.error || "Error while fetching campaign data");
  } finally {
    setLoading(false);
  }
};
 
 
  // Group trackers by phase and sequence
  const groupTrackersByPhaseAndSeq = (trackers) => {
    const grouped = {};
   
    trackers.forEach(tracker => {
      const phaseKey = tracker.phaseId || 'unknown_phase';
      const seqKey = tracker.seqId || 'unknown_seq';
      const groupKey = `${phaseKey}_${seqKey}`;
     
      if (!grouped[groupKey]) {
        grouped[groupKey] = {
          phase: phaseKey,
          sequence: seqKey,
          trackers: [],
          groupKey: groupKey
        };
      }
     
      grouped[groupKey].trackers.push(tracker);
    });
   
    // Sort groups by phase and sequence
    return Object.values(grouped).sort((a, b) => {
      // First sort by phase
      const phaseA = a.phase.replace('phase_', '');
      const phaseB = b.phase.replace('phase_', '');
      if (phaseA !== phaseB) {
        return parseInt(phaseA) - parseInt(phaseB);
      }
     
      // Then by sequence
      const seqA = a.sequence.split('_').pop();
      const seqB = b.sequence.split('_').pop();
      return parseInt(seqA) - parseInt(seqB);
    });
  };
 
  const getFilteredTrackers = (trackerType) => {
    const trackers = allTrackers[trackerType] || [];
    return trackers.filter(tracker => {
      const matchesSearch =
        tracker.lead_info?.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tracker.lead_info?.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tracker.lead_info?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tracker.campaignId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tracker.status?.toLowerCase().includes(searchTerm.toLowerCase());
 
      const matchesFilter =
        filterBy === 'all' ||
        (filterBy === 'sent' && tracker.status === 'sent') ||
        (filterBy === 'pending' && tracker.status === 'pending') ||
        (filterBy === 'queued' && tracker.status === 'queued') ||
        (filterBy === 'opened' && parseInt(tracker.open_count) > 0) ||
        (filterBy === 'clicked' && parseInt(tracker.click_count) > 0) ||
        (filterBy === 'replied' && parseInt(tracker.reply_count) > 0);
 
      return matchesSearch && matchesFilter;
    });
  };
 
  // Toggle group expansion
  const toggleGroup = (groupKey) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(groupKey)) {
      newExpanded.delete(groupKey);
    } else {
      newExpanded.add(groupKey);
    }
    setExpandedGroups(newExpanded);
  };
 
  // Expand all groups
  const expandAllGroups = () => {
    const filteredTrackers = getFilteredTrackers(activeTab);
    const groups = groupTrackersByPhaseAndSeq(filteredTrackers);
    const allGroupKeys = groups.map(group => group.groupKey);
    setExpandedGroups(new Set(allGroupKeys));
  };
 
  // Collapse all groups
  const collapseAllGroups = () => {
    setExpandedGroups(new Set());
  };
 
  async function getChats(tracker) {
    try {
      const contactName = `${tracker.lead_info?.first_name || ''} ${tracker.lead_info?.last_name || ''}`.trim();
     
      // Show popup with loading state
      setEmailPopup({
        isOpen: true,
        emails: null,
        contactName: contactName,
        loading: true
      });
 
      const json = {
        "thread_id": tracker.thread_id,
        "track_id": tracker.trackId,
        "campaign_id": tracker.campaignId,
        "execution_id": execId
      };
     
      const response = await axiosPublic.post(`tracking/search`, json);
      console.log("Chats fetched:", response.data);
     
      // Update popup with email data
      setEmailPopup({
        isOpen: true,
        emails: response.data,
        contactName: contactName,
        loading: false
      });
     
    } catch (err) {
      console.error("Error fetching chats:", err);
      toast.error("Error fetching chats");
     
      // Update popup to show error state
      setEmailPopup({
        isOpen: true,
        emails: null,
        contactName: '',
        loading: false
      });
    }
  }
 
  const closeEmailPopup = () => {
    setEmailPopup({
      isOpen: false,
      emails: null,
      contactName: '',
      loading: false
    });
  };
 
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
 
  const getStatusBadgeColor = (status) => {
    switch (status.toLowerCase()) {
      case 'sent':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'queued':
        return 'bg-blue-100 text-blue-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
 
  const getTabIcon = (tabName) => {
    switch (tabName) {
      case 'campaign':
        return <Activity className="h-4 w-4" />;
      case 'outreach':
        return <Target className="h-4 w-4" />;
      case 'followup':
        return <Repeat className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };
 
  // Render individual tracker row
  const renderTrackerRow = (tracker) => (
    <tr key={tracker.tracker_id} className="hover:bg-gray-50 transition-colors">
      <td className="px-3 py-2 whitespace-nowrap">
        <div className="flex items-center">
          <div className="w-6 h-6 bg-[#0056D2] rounded-full flex items-center justify-center mr-2">
            <User className="h-3 w-3 text-white" />
          </div>
          <div className="text-xs font-medium text-gray-900">
            {tracker.lead_info?.first_name} {tracker.lead_info?.last_name}
          </div>
        </div>
      </td>
      <td className="px-3 py-2">
        {tracker.lead_info?.email ? (
          <div className="flex items-center">
            <Mail className="h-3 w-3 text-[#0056D2] mr-1" />
            <div className="text-xs text-gray-900 truncate max-w-[150px]" title={tracker.lead_info.email}>
              {tracker.lead_info.email}
            </div>
          </div>
        ) : (
          <span className="text-xs text-gray-400">-</span>
        )}
      </td>
      <td className="px-3 py-2 whitespace-nowrap">
        <span className={`inline-flex px-1.5 py-0.5 text-xs font-medium rounded ${getStatusBadgeColor(tracker.status)}`}>
          {tracker.status}
        </span>
      </td>
      <td className="px-3 py-2 whitespace-nowrap">
        <div className="flex items-center">
          <Send className="h-3 w-3 text-[#0056D2] mr-1" />
          <div className="text-xs text-gray-900">{tracker.trackerType}</div>
        </div>
      </td>
      <td className="px-3 py-2 whitespace-nowrap text-center">
        <div className="flex items-center justify-center">
          <Eye className="h-3 w-3 text-[#0056D2] mr-1" />
          <span className="text-xs font-medium text-gray-900">{tracker.open_count}</span>
        </div>
      </td>
      <td className="px-3 py-2 whitespace-nowrap text-center">
        <div className="flex items-center justify-center">
          <MousePointer className="h-3 w-3 text-[#0056D2] mr-1" />
          <span className="text-xs font-medium text-gray-900">{tracker.click_count}</span>
        </div>
      </td>
      <td className="px-3 py-2 whitespace-nowrap text-center">
        <div className="flex items-center justify-center">
          <MessageCircle className="h-3 w-3 text-[#0056D2] mr-1" />
          <span className="text-xs font-medium text-gray-900">{tracker.reply_count}</span>
        </div>
      </td>
      <td className="px-3 py-2 whitespace-nowrap text-center">
        <div className="flex items-center justify-center">
          <button
            className="inline-flex space-x-1 items-center px-2 py-1 border border-[#0056D2] text-[#0056D2] hover:bg-[#0056D2] hover:text-white text-xs rounded transition-colors"
            onClick={() => { getChats(tracker) }}
            disabled={!tracker.thread_id}
          >
            <ExternalLink className="h-3 w-3" />  <span>Open</span>
          </button>
        </div>
      </td>
      <td className="px-3 py-2 whitespace-nowrap">
        {tracker.scheduled_time ?
        <div className="flex items-center">
          <Calendar className="h-3 w-3 text-[#0056D2] mr-1" />
          <div className="text-xs text-gray-900">{formatDate(tracker.scheduled_time)}</div>
        </div>
        : <Check className="h-4 w-4 text-green-500 mx-auto" />}
      </td>
    </tr>
  );
 
  const renderTrackerTable = (trackerType) => {
    const filteredTrackers = getFilteredTrackers(trackerType);
   
    if (filteredTrackers.length === 0) {
      return (
        <div className="bg-white rounded border p-4 text-center">
          <p className="text-xs text-gray-500">
            {searchTerm || filterBy !== 'all'
              ? `No ${trackerType} trackers found matching your criteria`
              : `No ${trackerType} trackers available`}
          </p>
        </div>
      );
    }
 
    const groupedTrackers = groupTrackersByPhaseAndSeq(filteredTrackers);
 
    return (
      <div className="bg-white rounded border overflow-hidden h-[65vh]">
        <div className="overflow-auto h-full">
          <table className="w-full">
            <thead className="bg-gray-50 border-b sticky top-0 z-10">
              <tr>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Opens</th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Clicks</th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Replies</th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Chats</th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Scheduled</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {groupedTrackers.map((group) => (
                <React.Fragment key={group.groupKey}>
                  {/* Group Header Row */}
                  <tr className="bg-gray-100 border-t-2 border-gray-200">
                    <td colSpan="9" className="px-3 py-3">
                      <button
                        onClick={() => toggleGroup(group.groupKey)}
                        className="flex items-center w-full text-left hover:bg-gray-200 rounded px-2 py-1 transition-colors"
                      >
                        {expandedGroups.has(group.groupKey) ? (
                          <ChevronDown className="h-4 w-4 text-gray-600 mr-2" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-gray-600 mr-2" />
                        )}
                        <div className="flex items-center">
                          <Layers className="h-4 w-4 text-[#0056D2] mr-2" />
                          <span className="text-sm font-semibold text-gray-800">
                            {group.phase.replace('phase_', 'Phase ')} - {group.sequence.replace(/_/g, ' ').replace(/seq /g, 'Sequence ')}
                          </span>
                          <span className="ml-2 bg-[#0056D2] text-white px-2 py-0.5 rounded-full text-xs">
                            {group.trackers.length} tracker{group.trackers.length !== 1 ? 's' : ''}
                          </span>
                        </div>
                      </button>
                    </td>
                  </tr>
                  {/* Group Content */}
                  {expandedGroups.has(group.groupKey) && group.trackers.map(tracker => renderTrackerRow(tracker))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };
 
  if (loading) {
    return (
      <div className="h-52 bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0056D2] mx-auto"></div>
          <p className="text-sm text-black mt-2">Loading campaign data...</p>
        </div>
      </div>
    );
  }
 
  if (error) {
    return (
      <div className="h-52 bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-sm text-red-500">Error: {error}</p>
          <button
            onClick={fetchCampaignData}
            className="mt-2 px-3 py-1 bg-[#0056D2] text-white text-sm rounded hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }
 
  const availableTabs = Object.keys(allTrackers).filter(key => allTrackers[key] && allTrackers[key].length > 0);
 
  return (
    <div className="min-h-screen bg-gray-50 p-3">
      {/* Email List Popup */}
      <EmailListPopup
        isOpen={emailPopup.isOpen}
        onClose={closeEmailPopup}
        emails={emailPopup.emails}
        contactName={emailPopup.contactName}
        loading={emailPopup.loading}
      />
 
      {/* Campaign Header */}
      {campaignData && (
        <div className="bg-white rounded border p-4 mb-4">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-lg font-semibold text-black flex items-center">
              <Activity className="h-5 w-5 text-[#0056D2] mr-2" />
              {campaignData.campaign_name}
            </h1>
            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${
              campaignData.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
            }`}>
              {campaignData.status}
            </span>
          </div>
          <div className="text-sm text-gray-600">
            <p>Campaign ID: {campaignData.campaign_id}</p>
            <p>Execution ID: {campaignData.execution_id}</p>
          </div>
        </div>
      )}
 
      {/* Summary Cards */}
      {summary && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <div className="bg-white rounded border p-3">
            <div className="flex items-center">
              <Activity className="h-4 w-4 text-[#0056D2] mr-2" />
              <div>
                <p className="text-xs text-gray-500">Campaign</p>
                <p className="text-sm font-semibold text-gray-900">{summary.campaign_count}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded border p-3">
            <div className="flex items-center">
              <Target className="h-4 w-4 text-[#0056D2] mr-2" />
              <div>
                <p className="text-xs text-gray-500">Outreach</p>
                <p className="text-sm font-semibold text-gray-900">{summary.outreach_count}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded border p-3">
            <div className="flex items-center">
              <Repeat className="h-4 w-4 text-[#0056D2] mr-2" />
              <div>
                <p className="text-xs text-gray-500">Follow-up</p>
                <p className="text-sm font-semibold text-gray-900">{summary.followup_count}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded border p-3">
            <div className="flex items-center">
              <Users className="h-4 w-4 text-[#0056D2] mr-2" />
              <div>
                <p className="text-xs text-gray-500">Total</p>
                <p className="text-sm font-semibold text-gray-900">{summary.total_count}</p>
              </div>
            </div>
          </div>
        </div>
      )}
 
      {/* Tabs */}
      {availableTabs.length > 1 && (
        <div className="bg-white rounded-t border-b-0 border">
          <div className="flex">
            {availableTabs.map((tabName) => (
              <button
                key={tabName}
                onClick={() => setActiveTab(tabName)}
                className={`flex items-center px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tabName
                    ? 'border-[#0056D2] text-[#0056D2] bg-blue-50'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {getTabIcon(tabName)}
                <span className="ml-2 capitalize">{tabName}</span>
                <span className="ml-2 bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs">
                  {allTrackers[tabName].length}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
 
      {/* Dashboard Header */}
      <div className="mb-3">
        <div className='flex justify-between'>
          <h1 className="text-sm text-black mb-3">
            {availableTabs.length > 1
              ? `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Trackers Dashboard`
              : 'Campaign Trackers Dashboard'
            }
          </h1>
          <h1 className='text-xs text-black'>
            Total {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Trackers: {allTrackers[activeTab]?.length || 0}
          </h1>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 mb-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 h-3 w-3" />
            <input
              type="text"
              placeholder="Search trackers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-black pl-7 pr-3 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:border-[#0056D2] focus:ring-1 focus:ring-[#0056D2]"
            />
          </div>
         
          {/* Filter */}
          <div className="relative">
            <Filter className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 h-3 w-3" />
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
              className="pl-7 text-black pr-6 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:border-[#0056D2] focus:ring-1 focus:ring-[#0056D2] bg-white"
            >
              <option value="all">All Trackers</option>
              <option value="sent">Sent</option>
              <option value="pending">Pending</option>
              <option value="queued">Queued</option>
              <option value="opened">Opened</option>
              <option value="clicked">Clicked</option>
              <option value="replied">Replied</option>
            </select>
          </div>
 
          {/* Group Controls */}
          <div className="flex gap-2">
            <button
              className='px-3 py-1.5 border border-gray-300 rounded text-xs text-gray-700 hover:bg-gray-50 transition-colors'
              onClick={expandAllGroups}
            >
              Expand All
            </button>
            <button
              className='px-3 py-1.5 border border-gray-300 rounded text-xs text-gray-700 hover:bg-gray-50 transition-colors'
              onClick={collapseAllGroups}
            >
              Collapse All
            </button>
          </div>
 
          <div>
            <button
              className='btn bg-blue-500 px-4 py-1 rounded-xl text-sm cursor-pointer text-white hover:bg-blue-600 transition-colors'
              onClick={() => fetchCampaignData()}
            >
              Refresh
            </button>
          </div>
        </div>
      </div>
 
      {/* Render Active Tab Table */}
      {availableTabs.length > 0 ? (
        renderTrackerTable(activeTab)
      ) : (
        <div className="bg-white rounded border p-4 text-center">
          <p className="text-xs text-gray-500">No trackers found for this campaign</p>
        </div>
      )}
    </div>
  );
};
 

export default CampaignTrackersDashboard;