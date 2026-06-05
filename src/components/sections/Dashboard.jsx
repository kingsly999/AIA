import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Building2, FolderOpen, Target, Bell, Users, Activity, RefreshCw, AlertCircle, Clock ,ChevronLeft, ChevronRight, ArrowUpRight, X} from 'lucide-react';
import { useRouter } from 'next/navigation'; 

import { setsection } from '@/app/redux/sectionslice';
import { useDispatch, useSelector, } from 'react-redux';
 
 
const Dashboard = () => {
  const dispatch = useDispatch();
 
  const router = useRouter();
  const [data, setData] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notificationsLoading, setNotificationsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notificationsError, setNotificationsError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState('');
  const [selectedOrgId, setSelectedOrgId] = useState(null);
  const [chartView, setChartView] = useState('all'); // 'all' or 'selected'
  const [selectedUserId, setSelectedUserId] = useState(null); // New state for user selection
  const [userChartView, setUserChartView] = useState('projects'); // 'projects' or other user metrics
  const [currentPage, setCurrentPage] = useState(1);
  const [showUserModal, setShowUserModal] = useState(false); // New state for user modal
  const itemsPerPage = 3;
  const API_URL = 'http://localhost:4005/dashboard/summary';
  // const API_URL = 'http://192.168.10.54:4005/dashboard/summary';
  const NOTIFICATIONS_API_URL = 'http://localhost:4005/general/get-notifications';
  // const NOTIFICATIONS_API_URL = 'http://192.168.10.54:4005/general/get-notifications';
 
  // const email = JSON.parse(localStorage.getItem("email") || '""');
  // console.log(email);
  
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
     
      const response = await fetch(API_URL, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
 
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
 
      const apiData = await response.json();
     
      if (!apiData.success) {
        throw new Error('API returned unsuccessful response');
      }
 
      setData(apiData);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };
 
  const fetchNotifications = async () => {
    try {
      setNotificationsLoading(true);
      setNotificationsError(null);
     
      const response = await fetch(NOTIFICATIONS_API_URL, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
 
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
 
      const apiData = await response.json();
     
      if (!apiData.success) {
        throw new Error('API returned unsuccessful response');
      }
 
      // Sort notifications by created_at (newest first)
      const sortedNotifications = apiData.data.sort((a, b) =>
        new Date(b.created_at) - new Date(a.created_at)
      );
     
      setNotifications(sortedNotifications);
            setCurrentPage(1);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setNotificationsError(errorMessage);
      console.error('Error fetching notifications:', err);
    } finally {
      setNotificationsLoading(false);
    }
  };
 
  const formatTimeAgo = (dateString) => {
    const now = new Date();
    const notificationDate = new Date(dateString);
    const diffInMinutes = Math.floor((now - notificationDate) / (1000 * 60));
   
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
   
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
   
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
   
    return notificationDate.toLocaleDateString();
  };
 
  const getActivityIcon = (activityType) => {
    switch (activityType.toLowerCase()) {
      case 'project':
        return <FolderOpen className="w-3 h-3" />;
      case 'organization':
        return <Building2 className="w-3 h-3" />;
      case 'system':
        return <AlertCircle className="w-3 h-3" />;
      case 'email config':
        return <Bell className="w-3 h-3" />;
      default:
        return <Activity className="w-3 h-3" />;
    }
  };
 
  const getActivityColor = (activityType) => {
    switch (activityType.toLowerCase()) {
      case 'project':
        return 'text-blue-600 bg-blue-100';
      case 'organization':
        return 'text-green-600 bg-green-100';
      case 'system':
        return 'text-yellow-600 bg-yellow-100';
      case 'email config':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  // Get users from selected organization
  const getSelectedOrgUsers = () => {
    if (!selectedOrgId || !data) return [];
    
    // Create mock user data based on organization (in real app, this would come from API)
    const selectedOrg = data.data.organizations_count.organizations.find(org => String(org.org_id) === String(selectedOrgId));
    const orgProjects = data.data.projects_with_organizations.filter(p => String(p.org_id) === String(selectedOrgId));
    
    // Generate user data based on user_count
    const users = [];
    for (let i = 1; i <= selectedOrg.user_count; i++) {
      const userProjects = Math.floor(Math.random() * (orgProjects.length + 1));
      users.push({
        user_id: i,
        name: `User ${i}`,
        email: `user${i}@${selectedOrg.company_name?.toLowerCase().replace(/\s+/g, '') || 'company'}.com`,
        projects_count: userProjects,
        role: i === 1 ? 'Admin' : (i <= Math.ceil(selectedOrg.user_count * 0.3) ? 'Manager' : 'Member')
      });
    }
    return users;
  };

  // Get organization user count data for chart
  const getOrgUserChartData = () => {
    if (!data) return [];
    
    return data.data.organizations_count.organizations.map(org => ({
      name: org.company_name || `Org ${org.org_id}`,
      userCount: org.user_count,
      org_id: org.org_id,
      isSelected: String(org.org_id) === String(selectedOrgId)
    }));
  };

  const handleUserSelection = (userId) => {
    setSelectedUserId(userId);
  };

  // Function to open user modal
  const handleShowUserDetails = () => {
    setShowUserModal(true);
    setSelectedUserId(null); // Reset user selection when opening modal
  };

  // Function to close user modal
  const handleCloseUserModal = () => {
    setShowUserModal(false);
    setSelectedUserId(null);
  };

   // Pagination calculations
  const totalPages = Math.ceil(notifications.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentNotifications = notifications.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };
  useEffect(() => {
    fetchData();
    fetchNotifications();
   
    // Set up auto-refresh every 5 minutes
    const interval = setInterval(() => {
      fetchData();
      fetchNotifications();
    }, 5 * 60 * 1000);
   
    return () => clearInterval(interval);
  }, []);
 
  useEffect(() => {
    if (selectedOrgId) {
      const chartsSection = document.getElementById("charts-section");
      if (chartsSection) {
        const yOffset = -120;
        const y = chartsSection.getBoundingClientRect().top + window.scrollY + yOffset;
       
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  }, [selectedOrgId]);
 
  const handleRefresh = () => {
    fetchData();
    fetchNotifications();
  };
 
  const handleOrgSelection = (orgId) => {
    setSelectedOrgId(orgId);
    setChartView('all'); // Reset chart view when selecting new org
    setSelectedUserId(null); // Reset user selection when changing org
    setShowUserModal(false); // Close user modal when changing org
  };
 
  // Loading state
  if (loading && !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 text-blue-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }
 
  // Error state
  if (error && !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Failed to Load Dashboard</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={handleRefresh}
            className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </button>
        </div>
      </div>
    );
  }
 
  if (!data) return null;
 
  // Organization total projects data
  const orgTotalData = data.data.organizations_count.organizations.map((org) => {
    const orgProjects = data.data.projects_with_organizations.filter((p) =>
      String(p.org_id) === String(org.org_id)
    );
   
    return {
      name: org.company_name || `Org ${org.org_id}`,
      totalProjects: orgProjects.length,
      org_id: org.org_id
    };
  });
 
  // Get chart data based on current view
  const getChartData = () => {
    if (chartView === 'selected' && selectedOrgId) {
      // Show only selected organization
      return orgTotalData.filter(org => String(org.org_id) === String(selectedOrgId));
    }
    // Show all organizations
    return orgTotalData;
  };
 
  // Selected organization project status data
  const getSelectedOrgStatusData = () => {
    if (!selectedOrgId) return [];
 
    const orgProjects = data.data.projects_with_organizations.filter((p) =>
      String(p.org_id) === String(selectedOrgId)
    );
 
    // Group projects by status
    const statusGroups = {};
    orgProjects.forEach(project => {
      if (!statusGroups[project.status]) {
        statusGroups[project.status] = [];
      }
      statusGroups[project.status].push(project);
    });
 
    return Object.entries(statusGroups).map(([status, projects]) => ({
      name: status,
      count: projects.length
    }));
  };
 
  const selectedOrgName = selectedOrgId
    ? data.data.organizations_count.organizations.find(org => String(org.org_id) === String(selectedOrgId))?.company_name || `Org ${selectedOrgId}`
    : '';
 
  const handleBarClick = (data, index) => {
    if (data && data.org_id) {
      // Toggle between showing all orgs and just the selected one
      if (chartView === 'all') {
        setChartView('selected');
        handleOrgSelection(data.org_id);
      } else {
        setChartView('all');
      }
    }
  };
 
const StatCard = ({ icon: Icon, title, value, subtitle, color,onClick }) => (
  <div
  onClick={onClick} 
  className="relative bg-white rounded-xl shadow-md border cursor-pointer border-gray-100 p-4 hover:shadow-lg hover:ring-1 hover:ring-gray-200 transition-all duration-300 group overflow-hidden">
    {/* Left border accent */}
    <div className={`absolute top-0 left-0 h-full w-1 ${color}`}></div>

    {/* Title and Icon */}
    <div className="flex items-center justify-between mb-2">
      <p className="text-xs font-semibold text-gray-500 uppercase">{title}</p>
      <div className={`p-1.5 rounded-md ${color}`}>
        {/* <Icon className="w-4 h-4 text-white" /> */}
      </div>
    </div>

    {/* Value with trend */}
    <div className="flex items-center gap-2">
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      
    </div>

    {/* Subtitle */}
    {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}

    {/* Faded background icon */}
    <div className="absolute bottom-2 right-2 opacity-10 text-gray-700 ">
      <Icon className="w-14 h-14" />
    </div>
  </div>
);

  
 
  const ChartCard = ({ title, children, height = "300px" }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-sm font-semibold text-gray-800 mb-4">{title}</h3>
      <div style={{ height }}>
        {children}
      </div>
    </div>
  );

  // User Details Modal Component
  const UserDetailsModal = () => {
    if (!showUserModal || !selectedOrgId) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
          {/* Modal Header */}
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-white bg-opacity-20 p-2 rounded-lg mr-3">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg">Organization User Analytics</h3>
                  <p className="text-purple-100 text-sm">User count distribution across organizations</p>
                </div>
              </div>
              <button
                onClick={handleCloseUserModal}
                className="text-white hover:text-purple-200 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
            {/* Organization User Count Chart */}
            <div className="mb-6">
              <ChartCard
                title="User Count by Organization"
                height="400px"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={getOrgUserChartData()}
                    margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 11 }}
                      stroke="#6b7280"
                      angle={-45}
                      textAnchor="end"
                      height={100}
                      interval={0}
                    />
                    <YAxis
                      tick={{ fontSize: 12 }}
                      stroke="#6b7280"
                      label={{ value: 'User Count', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip
                      contentStyle={{
                        fontSize: '12px',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                      }}
                      formatter={(value, name) => [`${value} users`, 'User Count']}
                      labelFormatter={(label) => `Organization: ${label}`}
                    />
                    <Bar
                      dataKey="userCount"
                      radius={[4, 4, 0, 0]}
                      name="User Count"
                      fill="#6A5ACD" 
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>

            {/* Organization Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-700">Total Organizations</p>
                    <p className="text-2xl font-bold text-purple-900">{data.data.organizations_count.total}</p>
                  </div>
                  <Building2 className="w-8 h-8 text-purple-600" />
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg border border-red-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-red-700">Total Users</p>
                    <p className="text-2xl font-bold text-red-900">
                      {data.data.organizations_count.organizations.reduce((sum, org) => sum + org.user_count, 0)}
                    </p>
                  </div>
                  <Users className="w-8 h-8 text-red-600" />
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-700">Average Users/Org</p>
                    <p className="text-2xl font-bold text-blue-900">
                      {Math.round(data.data.organizations_count.organizations.reduce((sum, org) => sum + org.user_count, 0) / data.data.organizations_count.total)}
                    </p>
                  </div>
                  <Activity className="w-8 h-8 text-blue-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
 
  return (
    <div className="min-h-screen bg-gray-50 p-2">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Sales Agent Dashboard</h1>
              <p className="text-sm text-gray-600 mt-1">Monitor your organizations, projects, and pipeline stages</p>
            </div>
            <div className="flex items-center space-x-2">
              {lastUpdated && (
                <p className="text-xs text-gray-500">
                  Last updated: {lastUpdated}
                </p>
              )}
              <button
                onClick={handleRefresh}
                disabled={loading || notificationsLoading}
                className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md shadow-sm text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${(loading || notificationsLoading) ? 'animate-spin' : ''}`} />
                Refresh
              </button>
               {/* <button
                onClick={()=>router.push('/Admin')}
                className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md shadow-sm text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
              >
                Admin
              </button> */}
            </div>
          </div>
        </div>
 
        {/* Stats Cards */}
       <div className="flex flex-col md:flex-row justify-between items-stretch gap-8 px-8 py-4">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 w-full max-w-md">
          <StatCard
            icon={Building2}
            title="Organizations"
            value={data.data.organizations_count.total || 0}
            subtitle="Active organizations"
            color="bg-blue-500"
            onClick={() => dispatch(setsection('Onboard'))}
          />
          <StatCard
            icon={FolderOpen}
            title="Campaigns"
            value={data.data.projects_count.total || 0}
            subtitle="Total campaigns"
            color="bg-green-500"
            onClick={() => dispatch(setsection('Campaigns'))}
          />
          <StatCard
            icon={Target}
            title="Stages"
            value={data.data.stage_summary.total_stages || 0}
            subtitle="Pipeline stages"
            color="bg-purple-500"
          />
          <StatCard
            icon={Activity}
            title="Active Campaigns"
            value={data.data.active_campaigns.project_count || 0}
            subtitle="Currently running"
            color="bg-orange-500"
          />
        </div>
  <div className="w-full md:max-w-xl">
            {/* Loading indicator for refresh */}
            {(loading || notificationsLoading) && data && (
              <div className="mb-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="flex items-center">
                    <RefreshCw className="w-4 h-4 text-blue-500 animate-spin mr-2" />
                    <p className="text-sm text-blue-700">Refreshing data...</p>
                  </div>
                </div>
              </div>
            )}

            {/* Error indicator for refresh */}
            {(error || notificationsError) && data && (
              <div className="mb-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <AlertCircle className="w-4 h-4 text-red-500 mr-2" />
                      <p className="text-sm text-red-700">
                        Failed to refresh: {error || notificationsError}
                      </p>
                    </div>
                    <button
                      onClick={handleRefresh}
                      className="text-sm text-red-600 hover:text-red-800 font-medium"
                    >
                      Retry
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Enhanced Recent Activity Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="bg-white bg-opacity-20 p-2 rounded-lg mr-3">
                      <Bell className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-lg">Recent Activity</h3>
                      <p className="text-blue-100 text-sm">Latest updates and notifications</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-blue-100 text-xs font-medium">Live</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                {notificationsLoading ? (
                  <div className="flex items-center justify-center h-64">
                    <div className="text-center">
                      <RefreshCw className="w-8 h-8 text-blue-500 animate-spin mx-auto mb-3" />
                      <span className="text-gray-500 text-sm">Loading activities...</span>
                    </div>
                  </div>
                ) : notificationsError ? (
                  <div className="flex items-center justify-center h-64 text-center">
                    <div>
                      <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
                      <p className="text-gray-700 font-medium mb-2">Unable to load activities</p>
                      <p className="text-gray-500 text-sm">{notificationsError}</p>
                      <button
                        onClick={fetchNotifications}
                        className="mt-3 text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Try again
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Activity List */}
                    <div className="space-y-4 min-h-[260px]">
                      {currentNotifications.length === 0 ? (
                        <div className="flex items-center justify-center h-64">
                          <div className="text-center">
                            <Activity className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-500 font-medium">No recent activities</p>
                            <p className="text-gray-400 text-sm">New activities will appear here</p>
                          </div>
                        </div>
                      ) : (
                        currentNotifications.map((notification, index) => (
                          <div 
                            key={notification.notification_id} 
                            className="group relative bg-gray-50 hover:bg-blue-50 rounded-lg p-2 transition-all duration-200 border border-transparent hover:border-blue-200"
                          >
                            <div className="flex items-start space-x-2 ">
                              <div className='flex flex-col gap-2'>
  {!notification.is_read && (
                                  
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[7px] font-semibold bg-gradient-to-r from-green-400 to-emerald-500 text-white shadow-md">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-white "></span>
      </span>
      New
    </span>
  
                      
                                )}
                              <div className={`p-2 rounded-lg border flex justify-center ${getActivityColor(notification.activity_type)} transition-all duration-200 group-hover:scale-110`}>
                                {getActivityIcon(notification.activity_type)}
                                
                              </div>
                              
                                </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-2">
                                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getActivityColor(notification.activity_type)} capitalize`}>
                                    {notification.activity_type}
                                  </span>
                                  <div className="flex items-center text-gray-400">
                                    <Clock className="w-3 h-3 mr-1" />
                                    <span className="text-xs font-medium">
                                      {formatTimeAgo(notification.created_at)}
                                    </span>
                                  </div>
                                   
                                </div>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                  {notification.activity_message}
                                </p>
                                
                              </div>
                            </div>
                            {/* Subtle hover indicator */}
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-transparent rounded-lg pointer-events-none transition-all duration-200"></div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                      <div className=" pt-2 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            Showing {startIndex + 1}-{Math.min(endIndex, notifications.length)} of {notifications.length}
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={handlePrevPage}
                              disabled={currentPage === 1}
                              className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            
                            <div className="flex space-x-1">
                              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                <button
                                  key={page}
                                  onClick={() => handlePageChange(page)}
                                  className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                                    currentPage === page
                                      ? 'bg-blue-500 text-white'
                                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                  }`}
                                >
                                  {page}
                                </button>
                              ))}
                            </div>

                            <button
                              onClick={handleNextPage}
                              disabled={currentPage === totalPages}
                              className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

      
            </div>
          </div>
        </div>
     
 
     
 
        {/* Charts Row - Only show when an organization is selected */}
        {selectedOrgId && (
          <>
          <div id="charts-section">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Chart 1 - Total Projects per Organization */}
              <ChartCard
                title={
                  <div className="flex items-center justify-between">
                    <span>
                      {chartView === 'all'
                        ? "Total Projects by Organization (Click bar to focus)"
                        : `Focused View: ${selectedOrgName}`}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setChartView('all')}
                        className={`px-2 py-1 text-xs rounded ${
                          chartView === 'all'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        Show All
                      </button>
                      <button
                        onClick={() => setChartView('selected')}
                        className={`px-2 py-1 text-xs rounded ${
                          chartView === 'selected'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                        disabled={!selectedOrgId}
                      >
                        Focus Selected
                      </button>
                    </div>
                  </div>
                }
                height="400px"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={getChartData()}
                    margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 11 }}
                      stroke="#6b7280"
                      angle={-45}
                      textAnchor="end"
                      height={100}
                      interval={0}
                    />
                    <YAxis
                      tick={{ fontSize: 12 }}
                      stroke="#6b7280"
                      label={{ value: 'Total Projects', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip
                      contentStyle={{
                        fontSize: '12px',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                      }}
                      formatter={(value, name) => [`${value} projects`, 'Total Projects']}
                      labelFormatter={(label) => `${label}`}
                    />
                    <Bar
                      dataKey="totalProjects"
                      fill={chartView === 'selected' ? "#10B981" : "#3B82F6"}
                      radius={[4, 4, 0, 0]}
                      name="Total Projects"
                      cursor="pointer"
                      onClick={handleBarClick}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
 
              {/* Chart 2 - Selected Organization Project Status */}
              <ChartCard
                title={`Project Status - ${selectedOrgName}`}
                height="400px"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={getSelectedOrgStatusData()}
                    margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 11 }}
                      stroke="#6b7280"
                      angle={-45}
                      textAnchor="end"
                      height={80}
                      interval={0}
                    />
                    <YAxis
                      tick={{ fontSize: 12 }}
                      stroke="#6b7280"
                      label={{ value: 'Project Count', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip
                      contentStyle={{
                        fontSize: '12px',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                      }}
                      formatter={(value, name) => [`${value} projects`, 'Count']}
                      labelFormatter={(label) => `Status: ${label}`}
                    />
                    <Bar
                      dataKey="count"
                      fill="#10B981"  
                      radius={[4, 4, 0, 0]}
                      name="Project Count"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          </div>

            {/* Selected Organization Info - Reduced size */}
            <div className="mb-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-semibold text-gray-800">Selected Organization</h3>
                  <div className="flex gap-2">
                    <div className={`px-2 py-1 text-xs rounded ${
                      chartView === 'all' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'
                    }`}>
                      View: {chartView === 'all' ? 'All Organizations' : 'Focused View'}
                    </div>
                    <button
                      onClick={handleShowUserDetails}
                      className="inline-flex items-center px-3 py-1 text-xs text-white bg-purple-600 hover:bg-purple-700 rounded-md transition-colors"
                    >
                      <Users className="w-3 h-3 mr-1" />
                      View Users
                    </button>
                    <button
                      onClick={() => setSelectedOrgId(null)}
                      className="inline-flex items-center px-2 py-1 text-xs text-gray-600 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                    >
                      Hide Charts
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="flex items-center">
                      <Building2 className="w-4 h-4 text-blue-600 mr-2" />
                      <span className="text-xs font-medium text-blue-800">{selectedOrgName}</span>
                    </div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="flex items-center">
                      <FolderOpen className="w-4 h-4 text-green-600 mr-2" />
                      <span className="text-xs font-medium text-green-800">
                        {data.data.projects_with_organizations.filter(p => String(p.org_id) === String(selectedOrgId)).length} Total Projects
                      </span>
                    </div>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 text-purple-600 mr-2" />
                      <span className="text-xs font-medium text-purple-800">
                        {data.data.organizations_count.organizations.find(org => String(org.org_id) === String(selectedOrgId))?.user_count || 0} Users
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
 
        {/* Organizations Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-800">Organizations Overview</h3>
              <Users className="w-4 h-4 text-gray-400" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Organization
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Users
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Campaigns
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status Distribution
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.data.organizations_count.organizations.map((org) => {
                  const orgProjects = data.data.projects_with_organizations.filter((p) =>
                    String(p.org_id) === String(org.org_id)
                  );
                  const totalProjects = orgProjects.length;
                 
                  // Get status distribution for this org
                  const statusCounts = {};
                  orgProjects.forEach(project => {
                    statusCounts[project.status] = (statusCounts[project.status] || 0) + 1;
                  });
 
                   return (
                    <tr key={org.org_id} className={`hover:bg-gray-50 ${String(selectedOrgId) === String(org.org_id) ? 'bg-blue-50' : ''}`}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                            <Building2 className="w-4 h-4 text-gray-600" />
                          </div>
                          <div>
                            <div className="text-xs font-medium text-gray-900">
                              {org.company_name || `Organization ${org.org_id}`}
                            </div>
                            <div className="text-xs text-gray-500">
                              {org.company_name ? 'Named Organization' : 'Unnamed Organization'}
                            </div>
                          </div>
                        </div>
                      </td>
                     <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {org.user_count}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {totalProjects} campaigns
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-wrap gap-1">
                          {Object.entries(statusCounts).length > 0 ? (
                            Object.entries(statusCounts).map(([status, count], statusIndex) => (
                              <span
                                key={statusIndex}
                                className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
                              >
                                {status}: {count}
                              </span>
                            ))
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                              No campaigns
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => setSelectedOrgId(org.org_id)}
                          className={`inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                            String(selectedOrgId) === String(org.org_id)
                              ? 'bg-blue-600 text-white hover:bg-blue-700'
                              : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                          }`}
                        >
                          {String(selectedOrgId) === String(org.org_id) ? 'Viewing Charts' : 'View Details'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* User Details Modal */}
        <UserDetailsModal />
      </div>
    </div>
  );
};
 
export default Dashboard;
