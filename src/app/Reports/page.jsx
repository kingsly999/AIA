'use client'
import { useState, useEffect } from 'react'
import Head from 'next/head'
import { useRouter, useSearchParams } from 'next/navigation'
import Header from '../../components/Header/Header'
import { ArrowLeft } from 'lucide-react'
import { axiosPublic } from '../api/constant'
 
const ReportPage = () => {
  const [reportData, setReportData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isClient, setIsClient] = useState(false)
  const searchParams = useSearchParams()
  const router = useRouter();
 
  const clientId = searchParams.get('org_id') || 'Global Knowledge Technologies_final'
 
  useEffect(() => {
    // Set client-side flag
    setIsClient(true)
    
    const fetchReport = async () => {
    const token = localStorage.getItem("token");
       await axiosPublic.get(`project/org-reports?client_id=${encodeURIComponent(clientId)}`,{
         headers: {
           Authorization: `Bearer ${token}`, // attach token
         },
       })
      .then((response) => {
        setReportData(response.data)
      })
      .catch((err) => {
        if(err.response && err.response.data && err.response.data.detail) {
          setError(err.response.data.detail)
        } else
        setError('Failed to fetch report data. Please try again later.')
      })
      .finally(() => {
        setLoading(false)
      })
    }
    fetchReport()
  }, [])
 
  

  const downloadAsPDF = () => {
    // Only run on client side
    if (!isClient || typeof window === 'undefined' || !reportData?.reports) return
    
    const printWindow = window.open('', '_blank')
    if (!printWindow) {
      alert('Please allow pop-ups for this site to download the PDF')
      return
    }
    
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${reportData.client_id || 'Report'}</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; margin: 40px; color: #333; }
          .header { text-align: center; margin-bottom: 40px; border-bottom: 2px solid #0056D2; padding-bottom: 20px; }
          .header h1 { color: #0056D2; margin-bottom: 10px; }
          .report-content { text-align: justify; line-height: 1.8; }
          @media print { body { margin: 20px; } .no-print { display: none; } }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Organizational Intelligence Report</h1>
          <p>Generated on ${new Date().toLocaleDateString()}</p>
        </div>
        <div class="report-content">
          ${reportData.reports}
        </div>
      </body>
      </html>
    `
    printWindow.document.write(htmlContent)
    printWindow.document.close()
    setTimeout(() => printWindow.print(), 250)
  }
 
  if (loading) return (
    <>
      <Header/>
      <div className='pt-16 pl-4 text-black'>
        <button className='flex gap-2 text-sm' onClick={() => router.back()}>
          <ArrowLeft className='border-2 w-5 h-5 border-black rounded-full' />
          Back
        </button>
      </div>
      <div className="flex flex-col min-h-72 pt-20">
        <div className="text-center py-10">Loading report...</div>
      </div>
    </>
  )
 
  if (error) return (
    <>
      <Header/>
      <div className='pt-16 pl-4 text-black'>
        <button className='flex gap-2 text-sm' onClick={() => router.back()}>
          <ArrowLeft className='border-2 w-5 h-5 border-black rounded-full' />
          Back
        </button>
      </div>
      <div className="flex flex-col min-h-72 pt-20">
        <div className="text-center text-red-500 py-10">Error: {error}</div>
      </div>
    </>
  )
 
  if (!reportData) return (
    <>
      <Header/>
      <div className='pt-16 pl-4 text-black'>
        <button className='flex gap-2 text-sm' onClick={() => router.back()}>
          <ArrowLeft className='border-2 w-5 h-5 border-black rounded-full' />
          Back
        </button>
      </div>
      <div className="flex flex-col min-h-72 pt-20">
        <div className="text-center py-10">No report data available.</div>
      </div>
    </>
  )
 
  return (
    <>
      <Header/>
      <div className='pt-16 pl-4 text-black'>
        <button className='flex gap-2 text-sm' onClick={() => router.back()}>
          <ArrowLeft className='border-2 w-5 h-5 border-black rounded-full' />
          Back
        </button>
      </div>
      <Head>
        <title>Organizational Intelligence Report - {reportData.client_id || 'Report'}</title>
        <meta name="description" content="Internal organizational capability report" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
     
      <div className="flex flex-col min-h-screen pt-4">
        {/* Download button - only show when client-side */}
        {isClient && (
          <div className="px-6 py-3 bg-gray-50">
            <div className="flex justify-end">
              <button
                onClick={downloadAsPDF}
                className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
              >
                <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download PDF
              </button>
            </div>
          </div>
        )}
 
        {/* Main content */}
        <main className="flex-1 px-6 pb-6 bg-gray-50 overflow-auto">
          <div
            id="report-content"
            className="bg-white rounded-xl shadow-md p-6 formatted-report"
            dangerouslySetInnerHTML={{
              __html: reportData.reports || '<p class="text-gray-500">No formatted report available.</p>',
            }}
          />
        </main>
      </div>
    </>
  )
}
 
export default ReportPage