// 'use client';

// import React, { useState, useRef, useCallback } from 'react';
// import { useOnboarding } from '../../app/context/onboardingContext';
// import * as XLSX from 'xlsx';

// const LeadsUpload = ({ errors = {} }) => {
//   const { formData, updateMultipleFields, uploadFile, removeFile, updateFileStatus, uploadedFile } = useOnboarding();
//   const [dragActive, setDragActive] = useState(false);
//   const [leadsCount, setLeadsCount] = useState(0);
//   const fileInputRef = useRef(null);

//   // Handle drag events
//   const handleDrag = useCallback((e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (e.type === "dragenter" || e.type === "dragover") {
//       setDragActive(true);
//     } else if (e.type === "dragleave") {
//       setDragActive(false);
//     }
//   }, []);

//   // Handle drop event
//   const handleDrop = useCallback((e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDragActive(false);

//     if (e.dataTransfer.files && e.dataTransfer.files[0]) {
//       handleFile(e.dataTransfer.files[0]);
//     }
//   }, []);

//   // Handle file selection
//   const handleFileSelect = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       handleFile(e.target.files[0]);
//     }
//   };

//   // Process the uploaded file
//   const handleFile = async (file) => {
//     // Validate file type
//     const validTypes = [
//       'application/vnd.ms-excel',
//       'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//       'text/csv'
//     ];

//     if (!validTypes.includes(file.type) && !file.name.match(/\.(xlsx|xls|csv)$/i)) {
//       uploadFile(file);
//       updateFileStatus('error', 'Invalid file type. Please upload Excel or CSV files only.');
//       return;
//     }

//     // Start upload process
//     const fileId = uploadFile(file);

//     try {
//       const data = await file.arrayBuffer();
//       const workbook = XLSX.read(data);
//       const sheetName = workbook.SheetNames[0];
//       const worksheet = workbook.Sheets[sheetName];
//       const jsonData = XLSX.utils.sheet_to_json(worksheet);

//       // Process the leads data
//       const processedLeads = jsonData.map((row, index) => ({
//         id: index + 1,
//         ...row
//       }));

//       setLeadsCount(processedLeads.length);

//       // Update file status to completed
//       updateFileStatus('completed');

//     } catch (error) {
//       console.error('Error processing file:', error);
//       updateFileStatus('error', 'Failed to process file. Please check the file format and try again.');
//     }
//   };

//   // Open file dialog
//   const openFileDialog = () => {
//     fileInputRef.current?.click();
//   };

//   // Remove uploaded file
//   const handleRemoveFile = () => {
//     removeFile();
//     setLeadsCount(0);
//     updateMultipleFields({
//       leadsData: null
//     });
//     if (fileInputRef.current) {
//       fileInputRef.current.value = '';
//     }
//   };

//   // Get current upload status
//   const isProcessing = uploadedFile?.status === 'uploading';
//   const isSuccess = uploadedFile?.status === 'completed';
//   const isError = uploadedFile?.status === 'error';
//   const fileName = uploadedFile?.name || '';
//   const errorMessage = uploadedFile?.error || '';

//   return (
//     <div className='space-y-6'>

//       <div className="grid grid-cols-1 gap-6 text-black">

//         {/* File Upload Area */}
//         <div 
//           className={`
//             relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer
//             animate-fade-in-up
//             ${dragActive 
//               ? 'border-blue-400 bg-blue-50' 
//               : isSuccess 
//                 ? 'border-green-400 bg-green-50' 
//                 : isError
//                   ? 'border-red-400 bg-red-50'
//                   : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50'
//             }
//           `}
//           style={{ animationDelay: '700ms' }}
//           onDragEnter={handleDrag}
//           onDragLeave={handleDrag}
//           onDragOver={handleDrag}
//           onDrop={handleDrop}
//           onClick={openFileDialog}
//         >
//           <input
//             ref={fileInputRef}
//             type="file"
//             accept=".xlsx,.xls,.csv"
//             onChange={handleFileSelect}
//             className="hidden"
//           />

//           {isProcessing ? (
//             <div className="flex flex-col items-center space-y-3">
//               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
//               <p className="text-sm text-slate-600">Processing your file...</p>
//             </div>
//           ) : isSuccess ? (
//             <div className="flex flex-col items-center space-y-3">
//               <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
//                 <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                 </svg>
//               </div>
//               <div>
//                 <p className="text-sm font-medium text-green-700">{fileName}</p>
//                 <p className="text-xs text-green-600">{leadsCount} leads uploaded successfully</p>
//               </div>
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   handleRemoveFile();
//                 }}
//                 className="text-xs text-red-500 hover:text-red-700 underline"
//               >
//                 Remove file
//               </button>
//             </div>
//           ) : isError ? (
//             <div className="flex flex-col items-center space-y-3">
//               <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
//                 <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               </div>
//               <div>
//                 <p className="text-sm font-medium text-red-700">Upload failed</p>
//                 <p className="text-xs text-red-600">{errorMessage || 'Please try again with a valid Excel or CSV file'}</p>
//               </div>
//             </div>
//           ) : (
//             <div className="flex flex-col items-center space-y-3">
//               <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
//                 <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
//                 </svg>
//               </div>
//               <div>
//                 <p className="text-sm font-medium text-slate-700">
//                   {dragActive ? 'Drop your file here' : 'Choose file or drag & drop'}
//                 </p>
//                 <p className="text-xs text-slate-500">Excel (.xlsx, .xls) or CSV files only</p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* File Format Guidelines */}
//         {/* <div className="animate-fade-in-up" style={{ animationDelay: '800ms' }}>
//           <div className="bg-slate-50 rounded-xl p-4">
//             <h3 className="text-sm font-medium text-slate-700 mb-2">Recommended File Format</h3>
//             <div className="text-xs text-slate-600 space-y-1">
//               <p>• <strong>Name:</strong> Full name or first/last name columns</p>
//               <p>• <strong>Email:</strong> Email address (required for most integrations)</p>
//               <p>• <strong>Company:</strong> Company or organization name</p>
//               <p>• <strong>Phone:</strong> Phone number</p>
//               <p>• <strong>Title:</strong> Job title or position</p>
//               <p>• <strong>Industry:</strong> Industry or sector</p>
//               <p>• Additional columns will be imported as custom fields</p>
//             </div>
//           </div>
//         </div> */}

//         {/* Error Display */}
//         {errors.leadsUpload && (
//           <div className="animate-fade-in-up" style={{ animationDelay: '900ms' }}>
//             <p className="text-xs text-red-500">{errors.leadsUpload}</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default LeadsUpload;


'use client';

import React, { useState, useRef, useCallback } from 'react';
import { useOnboarding } from '../../app/context/onboardingContext';
import * as XLSX from 'xlsx-js-style';

const LeadsUpload = ({ errors = {} }) => {
  const { formData, updateMultipleFields, uploadFile, removeFile, updateFileStatus, uploadedFile } = useOnboarding();
  const [dragActive, setDragActive] = useState(false);
  const [leadsCount, setLeadsCount] = useState(0);
  const fileInputRef = useRef(null);

  // Handle drag events
  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  // Handle drop event
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  // Handle file selection
  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  // Download sample file
  const downloadSample = () => {
    // Sample data with recommended format
    const sampleData = [
      {
        first_name: 'John',
        last_name: 'Smith',
        email: 'john.smith@example.com',
        phone_number: '9080934389',
        title: 'Marketing Director',
        headline: 'Technology',
        linkedin_url: 'https://www.linkedin.com/in/johnsmith',
        organization_name: 'Tech Solutions Inc.',
        city: 'New York',
        country: 'USA',
        seniority: 'Director'
      }
    ];


    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(sampleData);

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Leads Sample');

    // Generate and download the file
    XLSX.writeFile(workbook, 'leads_sample.xlsx');
  };

  // Process the uploaded file
  const handleFile = async (file) => {
    // Validate file type
    const validTypes = [
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'text/csv'
    ];

    if (!validTypes.includes(file.type) && !file.name.match(/\.(xlsx|xls|csv)$/i)) {
      uploadFile(file);
      updateFileStatus('error', 'Invalid file type. Please upload Excel or CSV files only.');
      return;
    }

    // Start upload process
    const fileId = uploadFile(file);

    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data);
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      // Process the leads data
      const processedLeads = jsonData.map((row, index) => ({
        id: index + 1,
        ...row
      }));

      setLeadsCount(processedLeads.length);

      // Update file status to completed
      updateFileStatus('completed');

    } catch (error) {
      console.error('Error processing file:', error);
      updateFileStatus('error', 'Failed to process file. Please check the file format and try again.');
    }
  };

  // Open file dialog
  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  // Remove uploaded file
  const handleRemoveFile = () => {
    removeFile();
    setLeadsCount(0);
    updateMultipleFields({
      leadsData: null
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Get current upload status
  const isProcessing = uploadedFile?.status === 'uploading';
  const isSuccess = uploadedFile?.status === 'completed';
  const isError = uploadedFile?.status === 'error';
  const fileName = uploadedFile?.name || '';
  const errorMessage = uploadedFile?.error || '';

  return (
    <div className='space-y-6'>

      <div className="grid grid-cols-1 gap-6 text-black">

        {/* Header with Upload and Download Sample Button */}
        <div className="flex flex-col sm:flex-row gap-3 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
          <div className="flex-1">
            <h3 className="text-sm font-medium text-slate-700 mb-1">Upload Your Leads</h3>
            <p className="text-xs text-slate-500">Upload Excel or CSV file with your lead data</p>
          </div>
          <button
            onClick={downloadSample}
            className="inline-flex items-center px-4 py-2 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors duration-200 border border-slate-300"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Sample
          </button>
        </div>

        {/* File Upload Area */}
        <div
          className={`
            relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer
            animate-fade-in-up
            ${dragActive
              ? 'border-blue-400 bg-blue-50'
              : isSuccess
                ? 'border-green-400 bg-green-50'
                : isError
                  ? 'border-red-400 bg-red-50'
                  : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50'
            }
          `}
          style={{ animationDelay: '700ms' }}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={openFileDialog}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileSelect}
            className="hidden"
          />

          {isProcessing ? (
            <div className="flex flex-col items-center space-y-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              <p className="text-sm text-slate-600">Processing your file...</p>
            </div>
          ) : isSuccess ? (
            <div className="flex flex-col items-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-green-700">{fileName}</p>
                <p className="text-xs text-green-600">{leadsCount} leads uploaded successfully</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveFile();
                }}
                className="text-xs text-red-500 hover:text-red-700 underline"
              >
                Remove file
              </button>
            </div>
          ) : isError ? (
            <div className="flex flex-col items-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-red-700">Upload failed</p>
                <p className="text-xs text-red-600">{errorMessage || 'Please try again with a valid Excel or CSV file'}</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">
                  {dragActive ? 'Drop your file here' : 'Choose file or drag & drop'}
                </p>
                <p className="text-xs text-slate-500">Excel (.xlsx, .xls) or CSV files only</p>
              </div>
            </div>
          )}
        </div>

        {/* File Format Guidelines */}


        {/* Error Display */}
        {errors.leadsUpload && (
          <div className="animate-fade-in-up" style={{ animationDelay: '900ms' }}>
            <p className="text-xs text-red-500">{errors.leadsUpload}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadsUpload;
