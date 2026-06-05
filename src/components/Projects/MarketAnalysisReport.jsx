"use client";
import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import {
  Loader2,
  Download,
  FileText,
  Mail,
  Building2,
  Search,
  MessageSquare,
  ChevronDown,
  ChevronRight,
  Play,
  Sheet,
} from "lucide-react";
import { axiosPublic } from "@/app/api/constant";
//  import DOMPurify from "isomorphic-dompurify";

// import Segment from '../../../public/Html/segmentation.html'

const MarketAnalysisReport = ({ execId, curStatus, subStatus,agentStatus }) => {
  // const [data, setData] = useState(null);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(null);
  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await fetch(`http://localhost:4005/project/sales-report/${execId}`);
  //       if (!response.ok) {
  //         throw new Error(`HTTP error! status: ${response.status}`);
  //       }
  //       const jsonData = await response.json();
  //       setData(jsonData);
  //     } catch (err) {
  //       setError(err.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchData();
  // }, []);

  const [data, setData] = useState(null);
    const [filterData,setFilterData]=useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);





  const [streamingText, setStreamingText] = useState('');
  const [streamingHtml, setStreamingHtml] = useState('');

  // Enhanced WebSocket state management
  const [functionCalls, setFunctionCalls] = useState([]);
  const [textResponses, setTextResponses] = useState([]);
  const [expandedSections, setExpandedSections] = useState({
    functionCalls: true,
    textResponses: true
  });

  const [sessionId, setSessionId] = useState(null);
  const [wsConnected, setWsConnected] = useState(false);
  const [postApiCalled, setPostApiCalled] = useState(false);
  const [streamingComplete, setStreamingComplete] = useState(false);

  const wsRef = useRef(null);
  const reconnectAttempts = useRef(0);
  const maxReconnectAttempts = 3;
  const streamingContainerRef = useRef(null);
  const[isDetailedReport,setIsDetailedReport] = useState(true);


  const [randomText, setRandomText] = useState('');
 
    const textData = ["AIA analyzes your target market 50x faster than traditional research methods.",
        "Get competitor insights that would take weeks to gather manually - in minutes.",
        "AIA identifies untapped market opportunities your competitors are missing.",
        "Build your ideal customer profile with AI-powered demographic analysis.",
        "Discover trending topics and seasonal opportunities to maximize campaign impact.",
        "AIA creates personalized outreach messages that boost response rates by 40%.",
        "Generate campaign strategies tailored to your specific industry and audience.",
        "Automate lead scoring to focus your team on the highest-converting prospects.",
        "AIA scrapes and enriches leads from multiple platforms simultaneously.",
        "Get market forecasts and trends to stay ahead of the competition.",
        "Generate professional content for email, SMS, and social media campaigns.",
        "AIA handles objections and follow-ups, freeing your team for closing deals.",
        "Track lead behavior across all touchpoints for smarter nurturing strategies.",
        "Reduce campaign setup time from days to minutes with AI automation.",
        "AIA ensures TRAI compliance for all your SMS marketing campaigns.",
        "Get instant SWOT analysis of your business and market position.",
        "Multi-channel outreach coordination increases lead conversion by 60%.",
        "AIA generates quotations and proforma invoices automatically.",
        "Scale your outreach without scaling your team - AIA works 24/7.",
        "Transform marketing guesswork into data-driven, profitable campaigns."]
 
 
    useEffect(() => {
        let id;
        id = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * textData.length - 1) + 1;
            setRandomText(textData[randomIndex]);
        }, 5000);
 
        return (() => clearInterval(id));
    }, []);

    useEffect(()=>{
       const token = localStorage.getItem("token");
       axiosPublic.get(`project/market-research?execid=${execId}`, {
      headers: {
        Authorization: `Bearer ${token}`, // attach token
      },
    })
       .then(res =>{
        setIsDetailedReport((res?.data?.data?.research_type === 0 ? false : true) || false);
       })
       .catch(err =>{
        console.log(err);
       })
    },[]);

  const hardcodedQuery = {
    "client_org_name": "Global Knowledge Technologies",
    "client_org_description": "",
    "products": ["Master AI-FlashCards"],
    "products_description": ["# Master AI - The Leitner Way Professional AI Learning System Transform Your AI Knowledge with Scientific Precision Master AI - The Leitner Way is a comprehensive flashcard learning system designed to help professionals master artificial intelligence concepts through the proven Leitner spaced repetition method. This innovative educational tool combines traditional learning techniques with modern AI curriculum to accelerate knowledge retention and practical understanding. What's Included Three Specialized Learning Tracks: AI for Business - Strategic AI implementation, ROI analysis, and organizational transformation AI for Finance - Fintech applications, algorithmic trading, risk management, and regulatory compliance General AI & ML - Core machine learning concepts, neural networks, and foundational AI principles Progressive Learning Structure:Each track contains three carefully curated difficulty levels: Basic - Fundamental concepts and terminology Intermediate - Applied knowledge and real-world scenarios Advanced - Complex implementations and strategic insights The Leitner Method Advantage The included Eco-System organizer utilizes the scientifically-proven Leitner spaced repetition technique, which optimizes memory retention by: Spacing review intervals based on your mastery level Prioritizing challenging concepts for frequent review Reducing time spent on already-mastered material Maximizing long-term knowledge retention Premium Quality Construction Durable Storage Boxes - Available in three distinctive colors for easy organization Professional Card Stock - High-quality flashcards designed for frequent use Systematic Organization - Clear labeling and structured progression paths Portable Design - Perfect for office, travel, or home study sessions Perfect For Business Executives seeking AI literacy for strategic decision-making Finance Professionals implementing AI in trading and risk management Students and Educators building foundational AI knowledge Career Changers transitioning into AI-focused roles Teams and Organizations standardizing AI knowledge across departments Why Choose Master AI - The Leitner Way? Unlike digital learning platforms that can be distracting, this tactile learning system provides focused, distraction-free study sessions. The physical act of handling cards combined with the proven Leitner method creates powerful neural pathways for lasting comprehension. Manufactured by Global Knowledge Technologies - Leaders in professional education solutions with a commitment to quality and educational excellence. Master AI concepts the way professionals learn best - systematically, scientifically, and successfully."],
    "client_id": "Global Knowledge Technologies"
  };

  // Toggle section expansion
  const toggleSection = (sectionName) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionName]: !prev[sectionName]
    }));
  };

  // WebSocket connection function
  const connectWebSocket = () => {
    try {
      wsRef.current = new WebSocket('ws://localhost:8052/ws');

      wsRef.current.onopen = () => {
        console.log('WebSocket connected');
        setWsConnected(true);
        reconnectAttempts.current = 0;
      };

      wsRef.current.onmessage = (event) => {
        try {
          const response = JSON.parse(event.data);
          console.log('WebSocket message received:', response);

          // Handle session_id
          if (response.session_id && !sessionId) {
            setSessionId(response.session_id);
            console.log('Session ID received:', response.session_id);
          }

          // Handle different response types
          if (response.type === 'function_call') {
            // Add function call to the list
            const newFunctionCall = {
              id: Date.now() + Math.random(),
              name: response.name,
              parameters: response.parameters || {},
              timestamp: new Date().toLocaleTimeString(),
              rawData: response
            };
            setFunctionCalls(prev => [...prev, newFunctionCall]);
          } else if (response.type === 'text') {
            // Handle streaming text content
            if (response.content) {
              const newTextResponse = {
                id: Date.now() + Math.random(),
                content: response.content,
                timestamp: new Date().toLocaleTimeString(),
                type: 'text',
                isHtml: response.content.includes('<') && response.content.includes('>')
              };

              setTextResponses(prev => {
                // Check if this is a continuation of the last response
                const lastResponse = prev[prev.length - 1];
                if (lastResponse && Date.now() - lastResponse.timestamp < 1000) {
                  // Update the last response content
                  const updated = [...prev];
                  updated[updated.length - 1] = {
                    ...lastResponse,
                    content: lastResponse.content + response.content
                  };
                  return updated;
                } else {
                  // Add as new response
                  return [...prev, newTextResponse];
                }
              });

              // Also update the streaming display
              setStreamingHtml(prev => prev + response.content);

              // Auto-scroll to bottom of streaming container
              setTimeout(() => {
                if (streamingContainerRef.current) {
                  streamingContainerRef.current.scrollTop = streamingContainerRef.current.scrollHeight;
                }
              }, 10);
            }
          } else {
            // Handle other message formats (fallback for older format)
            if (response.message || response.text || response.content) {
              const newText = response.message || response.text || response.content;
              setStreamingText(prev => prev + newText);

              // Add to text responses as well
              const newTextResponse = {
                id: Date.now() + Math.random(),
                content: newText,
                timestamp: new Date().toLocaleTimeString(),
                type: 'legacy',
                isHtml: false
              };
              setTextResponses(prev => [...prev, newTextResponse]);
            }
          }

          // Handle complete response
          if (response.type === 'complete' || response.status === 'complete') {
            console.log('Streaming complete');
            setStreamingComplete(true);
          }

        } catch (parseError) {
          console.error('Error parsing WebSocket message:', parseError);
          // If it's plain text, just append it
          setStreamingText(prev => prev + event.data);

          // Add to text responses
          const newTextResponse = {
            id: Date.now() + Math.random(),
            content: event.data,
            timestamp: new Date().toLocaleTimeString(),
            type: 'raw',
            isHtml: false
          };
          setTextResponses(prev => [...prev, newTextResponse]);
        }
      };

      wsRef.current.onerror = (error) => {
        console.error('WebSocket error:', error);
        setError('WebSocket connection error');
      };

      wsRef.current.onclose = (event) => {
        console.log('WebSocket closed:', event.code, event.reason);
        setWsConnected(false);

        // Attempt to reconnect if not intentionally closed
        if (event.code !== 1000 && reconnectAttempts.current < maxReconnectAttempts) {
          reconnectAttempts.current += 1;
          console.log(`Attempting to reconnect... (${reconnectAttempts.current}/${maxReconnectAttempts})`);
          setTimeout(() => {
            connectWebSocket();
          }, 2000 * reconnectAttempts.current);
        }
      };

    } catch (error) {
      console.error('Error creating WebSocket connection:', error);
      setError('Failed to establish WebSocket connection');
    }
  };

  // POST API call function
  const callPostApi = async (sessionIdToUse) => {
    if (postApiCalled) return;

    try {
      setPostApiCalled(true);
      const payload = {
        session_id: sessionIdToUse,
        query: JSON.stringify(hardcodedQuery)
      };

      console.log('Calling POST API with payload:', payload);

      const response = await fetch('http://localhost:8052/run-live-agent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`POST API error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log('POST API response:', result);

    } catch (error) {
      console.error('Error calling POST API:', error);
      setError(`POST API error: ${error.message}`);
    }
  };

  // Initial WebSocket connection and session handling
  // useEffect(() => {
  //   if (curStatus === "Market Research" && subStatus === "In Progress") {
  //     connectWebSocket();

  //     return () => {
  //       if (wsRef.current) {
  //         wsRef.current.close(1000, 'Component unmounting');
  //       }
  //     };
  //   }
  // }, [curStatus]);

  // useEffect(() => {
  //   if (sessionId && !postApiCalled && curStatus === "active") {
  //     callPostApi(sessionId);
  //   }
  // }, [sessionId, postApiCalled, curStatus]);


  const fetchData = async () => {
    if(subStatus === "In Progress" && curStatus === "Market Research"){
        return;
    }
    try {
      const token = localStorage.getItem("token");
       const response = await fetch(`http://localhost:4005/project/market-research-report/${execId}`,{
      //const response = await axiosPublic.get(`project/market-research-report/${execId}`,{
      headers: {
        Authorization: `Bearer ${token}`, // attach token
      },
    }
      );
      if (response.status === 404) {
  // backend not ready yet → keep loading & retry
  setTimeout(fetchData, 3000);
  return;
}


      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const jsonData = await response.json();
      setData(jsonData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


// const fetchData = async () => {
//   try {
//     // 🔁 Still running → poll
//     if (
//       curStatus === "Market Research" &&
//       subStatus === "In Progress"
//     ) {
//       setTimeout(fetchData, 3000);
//       return;
//     }

//     // ❌ Failed → stop immediately
//     if (
//       curStatus === "Market Research" &&
//       subStatus === "Failed" &&
//       agentStatus === "Failed"
//     ) {
//       setError("Market research failed. Please try again.");
//       setLoading(false);
//       return;
//     }

//     // ✅ Completed → fetch report
//     if (
//       curStatus === "Market Research" &&
//       subStatus === "Completed" &&
//       agentStatus === "Completed"
//     ) {
//       const token = localStorage.getItem("token");

//       const response = await fetch(
//         `http://localhost:4005/project/market-research-report/${execId}`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const jsonData = await response.json();
//       setData(jsonData);
//       setLoading(false);
//     }
//   } catch (err) {
//     setError(err.message);
//     setLoading(false);
//   }
// };



  const fetchFilterData = async () => {
    try{
      const token = localStorage.getItem("token");
         const response1 = await axiosPublic.get(`/project/get-project-campaign-data/${execId}`, {
            headers: {
              Authorization: `Bearer ${token}`, 
            },
          });
          setFilterData(response1.data);
    }
    catch(err){
      console.log(err);
    }
  }

  console.log(filterData)

  useEffect(() => {
    fetchData();
    fetchFilterData();
  }, [agentStatus, curStatus,subStatus]);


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



  const downloadAsPDF = () => {
    const orgData = data?.org_html_report || "";
    const marketContext = data?.market_context_html || "";
    const marketSegment = data?.market_segment_html || "";
    const targetOrg = data?.target_org_research_html || "";
    const prospectData = data?.prospect_research || "";
    const marketResearch = data?.market_research_html || "";
    const printWindow = window.open("", "_blank");
    let htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <style>
        @page { margin: 0; }
        body {
          font-family: Arial, sans-serif;
          line-height: 1.6;
          margin: 0;
          padding: 20px;
          color: #333;
        }
        .header {
          text-align: center;
          margin-bottom: 40px;
          border-bottom: 2px solid #0056D2;
          padding-bottom: 20px;
        }
        .header h1 {
          color: #0056D2;
          margin-bottom: 10px;
        }
        .section { margin-bottom: 40px; page-break-inside: avoid; }
        .section-title {
          color: #0056D2;
          font-size: 18px;
          font-weight: bold;
          margin-bottom: 15px;
          border-left: 4px solid #0056D2;
          padding-left: 10px;
        }

        /* =========================
           Scoped styles for Prospect Research
           ========================= */
        .pr-scope * { box-sizing: border-box; }
        .pr-scope h3 {
          font-size: 13px;
          font-weight: 600;
          color: #1f2937; /* gray-800 */
          margin: 12px 0 8px;
          padding-bottom: 6px;
          border-bottom: 1px solid #e5e7eb; /* gray-200 */
        }
        /* Use flex like Tailwind's flex-wrap */
        .pr-scope .chip-grid {
          display: flex !important;
          flex-wrap: wrap !important;
          align-items: flex-start !important;
          gap: 6px !important;
          margin: 10px 0 !important;
        }
        .pr-scope .chip {
          display: inline-block !important;
          background: #EFF6FF !important;   /* bg-blue-50 */
          color: #1D4ED8 !important;        /* text-blue-700 */
          padding: 4px 8px !important;      /* px-2 py-1 */
          border-radius: 9999px !important; /* rounded-full */
          font-size: 12px !important;       /* text-xs */
          font-weight: 500 !important;      /* font-medium */
          line-height: 1.2 !important;
          white-space: nowrap !important;
        }

        @media print {
          body { margin: 20px; }
          .no-print { display: none; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Complete Market Analysis Report </h1>
        <p>Generated on ${new Date().toLocaleDateString()}</p>
      </div>
  `;

    // Helper: escape text to avoid accidental HTML injection
    const esc = (s) =>
      String(s ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    // Robust chip renderer (uses spans + scoped classes)
    const renderArraySection = (arr, title) => {
      if (!arr || arr.length === 0) return "";
      return `
      <h3>${esc(title)}</h3>
      <div class="chip-grid">
        ${arr.map(item => `<span class="chip">${esc(item)}</span>`).join("")}
      </div>
    `;
    };
    if (orgData) htmlContent += `<div>${orgData}</div>`;
    if (marketContext) htmlContent += `<div>${marketContext}</div>`;
    if (marketSegment) htmlContent += `<div>${marketSegment}</div>`;
    if (targetOrg) htmlContent += `<div>${targetOrg}</div>`;
    if (marketResearch) htmlContent += `<div>${marketResearch}</div>`;
    

    if (prospectData) {
      let pr = prospectData;
      // try { pr = JSON.parse(prospectData); } catch (e) { pr = null; }

      // if (pr) {
      htmlContent += `
        <div class="section pr-scope">
          <div class="section-title">Target Market Research Data</div>
          ${renderArraySection(filterData?.campaign_data?.target_location, "Target Locations")}
          ${renderArraySection(pr.organization_industry_tag_ids, "Target Industries")}
          ${renderArraySection(filterData?.campaign_data?.job_titles, "Target Job Titles")}
          ${renderArraySection(pr.person_departments, "Target Departments")}
          ${renderArraySection(pr.person_seniorities, "Target Seniorities")}
          ${renderArraySection(pr.organization_num_employees_ranges, "Company Size Ranges")}
          ${renderArraySection(pr.person_skills, "Relevant Skills")}
          ${renderArraySection(pr.organization_technologies, "Technologies Used")}
          ${renderArraySection(filterData?.campaign_data?.target_industries.map(item => item.name), "Organization Keywords")}
          ${renderArraySection(pr.person_keywords, "Person Keywords")}
          ${renderArraySection(pr.person_not_titles, "Excluded Job Titles")}
          ${renderArraySection(pr.person_not_keywords, "Excluded Person Keywords")}
        </div>
      `;
      // }
    }

    htmlContent += `</body></html>`;

    printWindow.document.write(htmlContent);
    printWindow.document.close();

    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  const [activeTab, setActiveTab] = useState("org");

  if(curStatus === "active"){
    return(
       <div className="min-h-72 bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow-sm">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">
            {randomText || "Loading market analysis..."}
          </p>
        </div>
        {/* <div className="flex justify-center mt-6">
          <button className="bg-blue-600 px-2 py-1 rounded-lg text-white" onClick={handleProceed}>Proceed</button>
        </div> */}
      </div>

    )
  }


  if (curStatus === "Market Research" && subStatus === "In Progress") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow-sm">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">
            Loading market analysis...
          </p>
        </div>
      </div>
    );
  }

  // if (curStatus === "Market Research" && subStatus === "In Progress") {
  //   return (
  //     <div className="bg-gray-50 min-h-screen">
  //       <div className="max-w-6xl mx-auto p-6">
  //         <div className="bg-white rounded-lg shadow-sm">
  //           {/* Header */}
  //           <div className="p-4 border-b border-gray-200">
  //             <div className="flex items-center justify-center gap-3">
  //               <div className={`w-3 h-3 rounded-full ${wsConnected ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></div>
  //               <h2 className="text-lg font-semibold text-gray-800">
  //                 {wsConnected ? "AI Market Analysis in Progress..." : "Connecting..."}
  //               </h2>
  //             </div>
  //             {streamingComplete && (
  //               <div className="text-center mt-2">
  //                 <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
  //                   Analysis Complete
  //                 </span>
  //               </div>
  //             )}
  //           </div>

  //           {/* Content */}
  //           <div className="p-4 space-y-4">

  //             {/* Function Calls Section */}
  //             {functionCalls.length > 0 && (
  //               <div className="border border-gray-200 rounded-lg">
  //                 <button
  //                   onClick={() => toggleSection('functionCalls')}
  //                   className="w-full flex items-center justify-between p-3 bg-blue-50 hover:bg-blue-100 transition-colors rounded-t-lg"
  //                 >
  //                   <div className="flex items-center gap-2">
  //                     <Play className="w-4 h-4 text-blue-600" />
  //                     <span className="font-medium text-blue-800">Function Calls</span>
  //                     <span className="bg-blue-200 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
  //                       {functionCalls.length}
  //                     </span>
  //                   </div>
  //                   {expandedSections.functionCalls ?
  //                     <ChevronDown className="w-4 h-4 text-blue-600" /> :
  //                     <ChevronRight className="w-4 h-4 text-blue-600" />
  //                   }
  //                 </button>

  //                 {expandedSections.functionCalls && (
  //                   <div className="p-3 space-y-2 max-h-64 overflow-y-auto">
  //                     {functionCalls.map((call, index) => (
  //                       <div key={call.id} className="bg-white border border-blue-200 rounded p-3">
  //                         <div className="flex items-center justify-between mb-2">
  //                           <div className="flex items-center gap-2">
  //                             <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-mono">
  //                               #{index + 1}
  //                             </span>
  //                             <span className="font-medium text-blue-900">{call.name}</span>
  //                           </div>
  //                           <span className="text-xs text-gray-500">{call.timestamp}</span>
  //                         </div>
  //                         {Object.keys(call.parameters).length > 0 && (
  //                           <div className="mt-2">
  //                             <details className="text-xs">
  //                               <summary className="cursor-pointer text-gray-600 hover:text-gray-800">
  //                                 View Parameters
  //                               </summary>
  //                               <pre className="mt-2 bg-gray-50 p-2 rounded text-xs overflow-x-auto">
  //                                 {JSON.stringify(call.parameters, null, 2)}
  //                               </pre>
  //                             </details>
  //                           </div>
  //                         )}
  //                       </div>
  //                     ))}
  //                   </div>
  //                 )}
  //               </div>
  //             )}

  //             {/* Text Responses Section */}
  //             {(textResponses.length > 0 || streamingHtml || streamingText) && (
  //               <div className="border border-gray-200 rounded-lg">
  //                 <button
  //                   onClick={() => toggleSection('textResponses')}
  //                   className="w-full flex items-center justify-between p-3 bg-green-50 hover:bg-green-100 transition-colors rounded-t-lg"
  //                 >
  //                   <div className="flex items-center gap-2">
  //                     <MessageSquare className="w-4 h-4 text-green-600" />
  //                     <span className="font-medium text-green-800">AI Responses</span>
  //                     <span className="bg-green-200 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
  //                       {textResponses.length + (streamingHtml || streamingText ? 1 : 0)}
  //                     </span>
  //                     {(streamingHtml || streamingText) && !streamingComplete && (
  //                       <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse ml-1"></div>
  //                     )}
  //                   </div>
  //                   {expandedSections.textResponses ?
  //                     <ChevronDown className="w-4 h-4 text-green-600" /> :
  //                     <ChevronRight className="w-4 h-4 text-green-600" />
  //                   }
  //                 </button>

  //                 {expandedSections.textResponses && (
  //                   <div className="p-3 space-y-3 max-h-96 overflow-y-auto" ref={streamingContainerRef}>
  //                     {textResponses.map((response, index) => (
  //                       <div key={response.id} className="bg-white border border-green-200 rounded p-3">
  //                         <div className="flex items-center justify-between mb-2">
  //                           <div className="flex items-center gap-2">
  //                             <span className="bg-green-600 text-white px-2 py-1 rounded text-xs font-mono">
  //                               #{index + 1}
  //                             </span>
  //                             <span className={`px-2 py-1 rounded-full text-xs font-medium ${response.isHtml
  //                                 ? 'bg-purple-100 text-purple-800'
  //                                 : 'bg-gray-100 text-gray-800'
  //                               }`}>
  //                               {response.isHtml ? 'HTML' : 'TEXT'}
  //                             </span>
  //                           </div>
  //                           <span className="text-xs text-gray-500">{response.timestamp}</span>
  //                         </div>
  //                         <div className="text-xs text-gray-700">
  //                           {response.isHtml ? (
  //                             <div
  //                               className="prose prose-sm max-w-none"
  //                               dangerouslySetInnerHTML={{ __html: response.content }}
  //                             />
  //                           ) : (
  //                             <div className="whitespace-pre-wrap font-mono bg-gray-50 p-2 rounded">
  //                               {response.content}
  //                             </div>
  //                           )}
  //                         </div>
  //                       </div>
  //                     ))}

  //                     {/* Current Streaming Content - shown as the latest response */}
  //                     {(streamingHtml || streamingText) && (
  //                       <div className="bg-white border border-green-300 rounded p-3 border-l-4 border-l-green-500">
  //                         <div className="flex items-center justify-between mb-2">
  //                           <div className="flex items-center gap-2">
  //                             <span className="bg-green-600 text-white px-2 py-1 rounded text-xs font-mono">
  //                               #{textResponses.length + 1}
  //                             </span>
  //                             <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
  //                               <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
  //                               STREAMING
  //                             </span>
  //                           </div>
  //                           <span className="text-xs text-gray-500">Live</span>
  //                         </div>
  //                         <div className="text-xs text-gray-700">
  //                           {streamingHtml ? (
  //                             <div
  //                               className="prose prose-sm max-w-none"
  //                               dangerouslySetInnerHTML={{
  //                                 __html: streamingHtml + '<span class="animate-pulse ml-1 text-green-600">▊</span>'
  //                               }}
  //                             />
  //                           ) : (
  //                             <div className="whitespace-pre-wrap font-mono bg-gray-50 p-2 rounded">
  //                               {streamingText}
  //                               <span className="animate-pulse ml-1 text-green-600">▊</span>
  //                             </div>
  //                           )}
  //                         </div>
  //                       </div>
  //                     )}
  //                   </div>
  //                 )}
  //               </div>
  //             )}

  //             {/* Default message when no content */}
  //             {functionCalls.length === 0 && textResponses.length === 0 && !streamingText && !streamingHtml && (
  //               <div className="text-center py-12">
  //                 <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
  //                 <p className="text-gray-600">
  //                   {wsConnected
  //                     ? "Initializing AI market analysis..."
  //                     : "Establishing connection to analysis system..."
  //                   }
  //                 </p>
  //               </div>
  //             )}

  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }



  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center p-8 bg-white border border-red-200 rounded-lg max-w-md shadow-sm">
          <h2 className="font-semibold text-red-800 mb-2">
            Error Loading Data
          </h2>
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => fetchData()}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // const sections = parseMarketContext(data.market_context);
  const orgData = data?.org_html_report;
  const marketContext = data?.market_context_html;
  const marketSegment = data?.market_segment_html;
  const targetOrg = data?.target_org_research_html;
  const marketResearch = data?.market_research_html;
  // const prospectData =data?.prospect_research;

  const formatArrayData = (arr, title) => {
    // console.log(arr, title)
    if (!arr || arr.length === 0) return null;
    return (
      <div className="mb-3">
        <h3 className="text-xs font-semibold text-gray-800 mb-2 pb-1 border-b border-gray-200">{title}</h3>
        <div className="flex flex-wrap gap-1">
          {arr.map((item, index) => (
            <span key={index} className="inline-block bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  };

  const d = data?.prospect_research
  //   ? JSON.parse(data.prospect_research) 
  //   : null;

const organizationNames = d?.q_organization_keywords.map(item => item.name);
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Article Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="w-full px-4 py-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 text-blue-600 mb-2">
              <FileText size={16} />
              <span className="text-xs font-medium uppercase tracking-wide">
                Market Research Report
              </span>
            </div>
            <h1 className="text-sm font-bold text-gray-900 mb-2 leading-tight">
              Market Analysis Report 
            </h1>
            <div className="mb-3">
              <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
                Report Generated 
              </span>
            </div>
            <button
              onClick={downloadAsPDF}
              className="inline-flex items-center space-x-2 px-2 py-1 cursor-pointer bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <Download size={14} />
              <span className="text-xs font-medium">Download</span>
            </button>
          </div>
        </div>
      </div>
      <div className="w-full px-4 py-4">
        <div className="flex justify-center gap-2 bg-white shadow-sm rounded-2xl p-1 mb-6 text-xs">
          <button
            onClick={() => setActiveTab("org")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${activeTab === "org"
                ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow"
                : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <Sheet size={18} />
            Organization Research
          </button>
          {isDetailedReport ? 
          <>
          <button
            onClick={() => setActiveTab("market")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${activeTab === "market"
                ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow"
                : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <Building2 size={18} />
            Market Context
          </button>
          <button
            onClick={() => setActiveTab("segment")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${activeTab === "segment"
                ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow"
                : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <Mail size={18} />
            Market Segment
          </button>

          <button
            onClick={() => setActiveTab("target")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${activeTab === "target"
                ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow"
                : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <Mail size={18} />
            Target Research
          </button>
          </>
          :
          <button
            onClick={() => setActiveTab("market_research")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${activeTab === "market_research"
                ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow"
                : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <Mail size={18} />
            Market Research
          </button>
}

          <button
            onClick={() => setActiveTab("prospect")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${activeTab === "prospect"
                ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow"
                : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <Search size={18} />
            Prospect Research
          </button>
        </div>

        {/* Content */}
        {/* <div className="bg-white shadow rounded-2xl p-6">
          {activeTab === "org" && (
            <div>
              <h2 className="text-base font-semibold mb-4 text-blue-600 text-center">
                Organization Research
              </h2>
              <iframe
                srcDoc={orgData}
                className="w-full h-[80vh] border rounded-lg shadow-sm overflow-x-scroll"
                sandbox=""
              />
            </div>
          )}
          {activeTab === "market" && (
            <div>
              <h2 className="text-base font-semibold mb-4 text-blue-600 text-center">
                Market Context
              </h2>
              <iframe
                srcDoc={marketContext}
                className="w-full h-[80vh] border rounded-lg shadow-sm overflow-x-scroll"
                sandbox=""
              />
            </div>
          )}

          {activeTab === "segment" && (
            <div>
              <h2 className="text-base font-semibold mb-4 text-blue-600 text-center">
                Client Organization Intelligence
              </h2>
              <iframe
                srcDoc={marketSegment}
                className="w-full h-[80vh] border rounded-lg shadow-sm"
                sandbox=""
              />
            </div>
          )}

          {activeTab === "target" && (
            <div>
              <h2 className="text-base font-semibold mb-4 text-blue-600 text-center">
                Target Organization Research Data
              </h2>
              {
                targetOrg != "" ? (
                  <iframe
                    srcDoc={targetOrg}
                    className="w-full h-[80vh] border rounded-lg shadow-sm"
                    sandbox=""
                  />
                ) : (
                  <div className="text-center w-full">
                    <p>No target companies have been added yet.</p>
                  </div>
                )
              }

            </div>
          )}


          {activeTab === "prospect" && (
    <div>
      <h2 className="text-base font-semibold mb-4 text-blue-600 text-center">
        Prospect Research Data
      </h2>
      {curStatus === "Market Research" && (subStatus === "prospect_research updated" || subStatus === "target_org_research updated" || subStatus === "completed") ? (
        <div className="space-y-4">
          {formatArrayData(d?.organization_locations, "Target Locations")}
          {formatArrayData(d?.organization_industry_tag_ids, "Target Industries")}
          {formatArrayData(d?.person_titles, "Target Job Titles")}
          {formatArrayData(d?.person_departments, "Target Departments")}
          {formatArrayData(d?.person_seniorities, "Target Seniorities")}
          {formatArrayData(d?.organization_num_employees_ranges, "Company Size Ranges")}
          {formatArrayData(d?.person_skills, "Relevant Skills")}
          {formatArrayData(d?.organization_technologies, "Technologies Used")}
          {formatArrayData(d?.organization_keywords, "Organization Keywords")}
          {formatArrayData(d?.person_keywords, "Person Keywords")}
          {formatArrayData(d?.person_not_titles, "Excluded Job Titles")}
          {formatArrayData(d?.person_not_keywords, "Excluded Person Keywords")}
        </div>
      ) : curStatus === "Market Research" ? (
        <div className="flex items-center justify-center h-[80vh] text-gray-500">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>Content is being generated...</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {formatArrayData(d?.organization_locations, "Target Locations")}
          {formatArrayData(d?.organization_industry_tag_ids, "Target Industries")}
          {formatArrayData(d?.person_titles, "Target Job Titles")}
          {formatArrayData(d?.person_departments, "Target Departments")}
          {formatArrayData(d?.person_seniorities, "Target Seniorities")}
          {formatArrayData(d?.organization_num_employees_ranges, "Company Size Ranges")}
          {formatArrayData(d?.person_skills, "Relevant Skills")}
          {formatArrayData(d?.organization_technologies, "Technologies Used")}
          {formatArrayData(d?.organization_keywords, "Organization Keywords")}
          {formatArrayData(d?.person_keywords, "Person Keywords")}
          {formatArrayData(d?.person_not_titles, "Excluded Job Titles")}
          {formatArrayData(d?.person_not_keywords, "Excluded Person Keywords")}
        </div>
      )}
    </div>
  )}

        </div> */}

        <div className="bg-white shadow rounded-2xl p-6">
  {activeTab === "org" && (
    <div>
      <h2 className="text-base font-semibold mb-4 text-blue-600 text-center">
        Organization Research
      </h2>
      
        <iframe
          srcDoc={orgData}
          className="w-full h-[80vh] border rounded-lg shadow-sm overflow-x-scroll"
          sandbox=""
        />
      
    </div>
  )}

  {activeTab === "market" && (
    <div>
      <h2 className="text-base font-semibold mb-4 text-blue-600 text-center">
        Market Context
      </h2>
      { (agentStatus === "market_context updated" || agentStatus === "market_segment updated" || agentStatus === "client_org_research updated" ||  agentStatus === "target_org_research updated" || agentStatus === "prospect_research Completed"  || agentStatus === "Completed" || agentStatus === "Failed") ? (
        <iframe
          srcDoc={marketContext}
          className="w-full h-[80vh] border rounded-lg shadow-sm overflow-x-scroll"
          sandbox=""
        />
      ) :  (
        <div className="flex items-center justify-center h-[80vh] text-gray-500">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>Content is being generated...</p>
          </div>
        </div>
      ) }
    </div>
  )}

  {activeTab === "segment" && (
    <div>
      <h2 className="text-base font-semibold mb-4 text-blue-600 text-center">
        Market Segment
      </h2>
      { (agentStatus === "market_segment updated" || agentStatus === "client_org_research updated" || agentStatus === "prospect_research Completed" ||  agentStatus === "target_org_research updated" || agentStatus === "Completed" || agentStatus === "Failed") ? (
        <iframe
          srcDoc={marketSegment}
          className="w-full h-[80vh] border rounded-lg shadow-sm"
          sandbox=""
        />
      ) :  (
        <div className="flex items-center justify-center h-[80vh] text-gray-500">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>Content is being generated...</p>
          </div>
        </div>
      ) }
    </div>
  )}

  {activeTab === "market_research" && (
    <div>
      <h2 className="text-base font-semibold mb-4 text-blue-600 text-center">
        Market Research
      </h2>
      { (agentStatus === "market_segment updated" || agentStatus === "client_org_research updated" || agentStatus === "prospect_research Completed" ||  agentStatus === "target_org_research updated" || agentStatus === "Completed" || agentStatus === "Failed") ? (
        <iframe
          srcDoc={marketResearch}
          className="w-full h-[80vh] border rounded-lg shadow-sm"
          sandbox=""
        />
      ) :  (
        <div className="flex items-center justify-center h-[80vh] text-gray-500">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>Content is being generated...</p>
          </div>
        </div>
      ) }
    </div>
  )}

  {activeTab === "target" && (
    <div>
      <h2 className="text-base font-semibold mb-4 text-blue-600 text-center">
        Target Organization Research Data
      </h2>
      {(agentStatus === "target_org_research updated" || agentStatus === "prospect_research Completed" ||  agentStatus === "Completed" || agentStatus === "Failed") ? (
        targetOrg !== "" ? (
          <iframe
            srcDoc={targetOrg}
            className="w-full h-[80vh] border rounded-lg shadow-sm"
            sandbox=""
          />
        ) : (
          <div className="text-center w-full">
            <p>No target companies have been added yet.</p>
          </div>
        )
      ) :  (
        <div className="flex items-center justify-center h-[80vh] text-gray-500">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>Content is being generated...</p>
          </div>
        </div>
      )}
    </div>
  )}

  {activeTab === "prospect" && (
    <div>
      <h2 className="text-base font-semibold mb-4 text-blue-600 text-center">
        Prospect Research Data
      </h2>
      {(  agentStatus === "prospect_research Completed" || agentStatus === "Completed" || agentStatus === "Failed") ? (
        <div className="space-y-4">
          {formatArrayData(filterData?.campaign_data?.target_location, "Target Locations")}
          {formatArrayData(d?.organization_industry_tag_ids, "Target Industries")}
          {formatArrayData(filterData?.campaign_data?.job_titles, "Target Job Titles")}
          {formatArrayData(d?.person_departments, "Target Departments")}
          {formatArrayData(d?.person_seniorities, "Target Seniorities")}
          {formatArrayData(d?.organization_num_employees_ranges, "Company Size Ranges")}
          {formatArrayData(d?.person_skills, "Relevant Skills")}
          {formatArrayData(d?.organization_technologies, "Technologies Used")}
          {formatArrayData(filterData?.campaign_data?.target_industries.map(item => item.name), "Organization Keywords")}
          {formatArrayData(d?.person_keywords, "Person Keywords")}
          {formatArrayData(d?.q_keywords, "Keywords")}
          {formatArrayData(d?.person_not_titles, "Excluded Job Titles")}
          {formatArrayData(d?.person_not_keywords, "Excluded Person Keywords")}
        </div>
      ) : (
        <div className="flex items-center justify-center h-[80vh] text-gray-500">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>Content is being generated...</p>
          </div>
        </div>
      ) }
    </div>
  )}
</div>

        <div className="mt-4 text-center text-gray-500 text-xs">
          <p>
            Comprehensive market analysis report with organizational
            intelligence and prospect research data.
          </p>
          {data?.project_id && (
            <p className="mt-1">Project ID: {data?.project_id}</p>
          )}
        </div>
        {/* <div className="flex justify-center mt-6">
          <button className="bg-blue-600 px-2 py-1 rounded-lg text-white" onClick={handleProceed}>Proceed</button>
        </div> */}
      </div>
    </div>
  );
};

export default MarketAnalysisReport;