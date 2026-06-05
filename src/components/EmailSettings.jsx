"use client"
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { axiosPublic } from '@/app/api/constant';
import { Mail, ArrowLeft, User, Eye, EyeOff, Plus, X, Trash2, Calendar, AlertCircle, ChevronDown, Building2, ExternalLink, Edit } from 'lucide-react';
import { FaGoogle, FaMicrosoft } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Router from 'next/router';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { setsection } from '@/app/redux/sectionslice';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });
// API functions
const fetchOrganizations = async () => {
  try {
    const res = await axiosPublic.get('/onboarding/get-organizations', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });

    if (res.status === 200) {
      return res.data;
    }
  } catch (error) {
    console.error('Error fetching organizations:', error);
    throw error;
  }
};

const fetchUserEmails = async (orgId) => {
  try {
    const res = await axiosPublic.get(`/tracking/getEmailsByClientId/${orgId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });

    if (res.status === 200) {

      return res.data;

    }
  } catch (error) {
    console.error('Error fetching emails:', error);
    throw error;
  }
};

export default function EmailSettingsComponent() {
  const router = useRouter()
  const dispatch = useDispatch()
  const [currentStep, setCurrentStep] = useState('list');
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [userEmails, setUserEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [passwordError, setPasswordError] = useState('');
  const [organizations, setOrganizations] = useState([]);
  const [selectedOrg, setSelectedOrg] = useState(null);
  const [showOrgDropdown, setShowOrgDropdown] = useState(false);
  const [orgLoading, setOrgLoading] = useState(true);
  const [showInfoPopup, setShowInfoPopup] = useState(false);
  const [showSignatureModal, setShowSignatureModal] = useState(false);
  const [signatureText, setSignatureText] = useState('');
  const [signatureName, setSignatureName] = useState('');
  const [signatureList, setSignatureList] = useState([]);
  const [selectedSignatureId, setSelectedSignatureId] = useState('new');
  const [selectedEmailUuid, setSelectedEmailUuid] = useState(null);
  const [isUpdateMode, setIsUpdateMode] = useState(false);
  const [isPolicyAccepted, setIsPolicyAccepted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });

  const providers = [
    {
      id: 'gmail',
      name: 'Gmail',
      icon: <FaGoogle className="text-sm" />,
      color: 'from-red-500 to-orange-500',
      description: 'Connect with Gmail'
    },
    {
      id: 'outlook',
      name: 'Microsoft Outlook',
      icon: <FaMicrosoft className="text-sm" />,
      color: 'from-blue-600 to-indigo-600',
      description: 'Connect with Outlook'
    }
  ];

  // Load organizations on component mount
  useEffect(() => {
    loadOrganizations();
  }, []);

  // Load emails when organization is selected
  useEffect(() => {
    if (selectedOrg) {
      loadUserEmails();
    }
  }, [selectedOrg]);

  const loadOrganizations = async () => {
    try {
      setOrgLoading(true);
      const orgData = await fetchOrganizations();

      if (orgData.organizations && orgData.organizations.length > 0) {
        setOrganizations(orgData.organizations);
        if (orgData.organizations.length === 1) {
          setSelectedOrg(orgData.organizations[0]);
        }
      } else {
        setOrganizations([]);
      }
      setOrgLoading(false);

    } catch (error) {
      setOrgLoading(true);

      console.error('Error loading organizations:', error);
      toast.error(error.response.data.message || 'Failed to load organizations');
    } finally {
    }
  };

  const loadUserEmails = async () => {
    if (!selectedOrg) return;

    try {
      const emails = await fetchUserEmails(selectedOrg.org_id);
      setLoading(false);

      setUserEmails(emails);


    } catch (error) {
      setUserEmails([])
      setLoading(false);
      console.error('Error loading user emails:', error);
      //toast.error(error.response.data.message || "Error loading user emails");
    }
  };

  const handleOrgSelect = (org) => {
    setSelectedOrg(org);
    setShowOrgDropdown(false);
  };

  const handleProviderSelect = (provider) => {
    setSelectedProvider(provider);
    setCurrentStep('auth-method');
  };

  const handleOAuthRedirect = () => {
    const authUrls = {
      gmail: `http://localhost:4005/auth/google?client_id=${selectedOrg.org_id}`,
      outlook: `http://localhost:4005/auth/login?client_id=${selectedOrg.org_id}`
    };

    const redirectUrl = authUrls[selectedProvider.id];

    if (redirectUrl) {
      window.location.href = redirectUrl;
    } else {
      console.error('Unknown provider:', selectedProvider.id);
    }
  };

  const handleManualEntry = () => {
    setCurrentStep('manual-form');
  };

  const validatePassword = (password, provider) => {
    if (provider?.id === 'gmail') {
      if (password.length > 0 && password.length < 16) {
        return 'App password must be exactly 16 characters. Please follow the instructions above to generate a proper App password.';
      }
      if (password.length > 16) {
        return 'App password should be exactly 16 characters.';
      }
    }
    return '';
  };

  const handleFormSubmit = async () => {
    const passwordValidationError = validatePassword(formData.password, selectedProvider);
    if (passwordValidationError) {
      setPasswordError(passwordValidationError);
      return;
    }

    const submitData = {
      ...formData,
      clientId: selectedOrg.org_id, // Use selected organization ID
      emailProvider: selectedProvider.id,
      // serviceType:'smtp' ,
    };

    try {
      const res = await axiosPublic.post('/tracking/create-email-config', submitData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (res.status === 201) {
        console.log('Form submitted:', submitData);

        const newEmail = {
          id: userEmails.length + 1,
          ...formData,
          emailProvider: selectedProvider.id,
          //serviceType:'smtp' ,
          dateAdded: new Date().toISOString().split('T')[0]
        };

        toast.success(res.data.message);
        loadUserEmails()
        // setUserEmails(prev => [...prev, newEmail]);

        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          password: ''
        });
        setPasswordError('');
        setCurrentStep('list');
      }
    } catch (error) {
      console.log(error.response?.data?.message);
      //toast.error(error.response?.data?.error || 'Failed to create email configuration');
      console.error("Full error:", error);
    }
  };

  const handleEditSignature = async (emailId) => {
    setSelectedEmailUuid(emailId);
    try {
      const res = await axiosPublic.get(`/emailSig/email-config/${emailId}/signature`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      console.log('Signature response:', res.data);

      if (res.status === 200) {
        try {
          if (res.data.message === "Signature not found") {
            setSignatureList([]);
            setSignatureText('');
            setSignatureName('');
            setSelectedSignatureId('new');
            setIsUpdateMode(false);
          } else {
            let signatures = [];
            // Robust array parsing
            if (Array.isArray(res.data.data)) {
              signatures = res.data.data;
            } else if (res.data.data) {
              signatures = [res.data.data];
            } else if (res.data && !res.data.message) {
              // Fallback if data is at root and looks like signature
              signatures = [res.data];
            }

            console.log('Processed signatures list:', signatures);
            setSignatureList(signatures);

            if (signatures.length > 0) {
              // Select first signature by default
              const firstSig = signatures[0];
              setSignatureText(firstSig.signatureHtml || firstSig.signatureText || '');
              setSignatureName(firstSig.signatureName || '');
              setSelectedSignatureId(firstSig.uuid || firstSig.id);
              setIsUpdateMode(true);
            } else {
              setSignatureText('');
              setSignatureName('');
              setSelectedSignatureId('new');
              setIsUpdateMode(false);
            }
          }
          setShowSignatureModal(true);
        } catch (innerError) {
          console.error("Crash processing signature response:", innerError);
          toast.error("Error processing signature data");
        }
      }
    } catch (error) {
      console.error('Error fetching signature:', error);
      if (error.response && (error.response.status === 404 || error.response.data.message === "Signature not found")) {
        setSignatureList([]);
        setSignatureText('');
        setSignatureName('');
        setSelectedSignatureId('new');
        setIsUpdateMode(false);
        setShowSignatureModal(true);
      } else {
        // This is where "Failed to fetch" usually comes from if there's a JS error in the try/catch block
        // But my inner try/catch should catch the JS error now.
        toast.error(error.response?.data?.message || 'Failed to fetch signature');
      }
    }
  };

  const handleSignatureSelect = (val) => {
    setSelectedSignatureId(val);
    if (val === 'new') {
      setSignatureName('');
      setSignatureText('');
      setIsUpdateMode(false);
    } else {
      // Handle both UUID (string) and ID (number)
      const selectedSig = signatureList.find(s => (String(s.uuid) === String(val) || String(s.id) === String(val)));
      if (selectedSig) {
        setSignatureName(selectedSig.signatureName || '');
        setSignatureText(selectedSig.signatureHtml || selectedSig.signatureText || '');
        setIsUpdateMode(true);
      }
    }
  };

  const handleSaveSignature = async () => {
    if (!selectedEmailUuid) return;

    const payload = {
      signatureName: signatureName,
      signatureHtml: signatureText,
      signatureText: signatureText.replace(/<[^>]*>?/gm, '')
    };

    try {
      let res;
      // If updating an existing signature (not 'new'), use PUT
      if (isUpdateMode && selectedSignatureId !== 'new') {
        const sigUuid = selectedSignatureId;
        res = await axiosPublic.put(`/emailSig/email-config/${selectedEmailUuid}/signature`,
          { ...payload, id: sigUuid, uuid: sigUuid },
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
      } else {
        // Creating new
        res = await axiosPublic.post(`/emailSig/email-config/${selectedEmailUuid}/signature`,
          payload,
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
      }

      if (res.status === 200 || res.status === 201) {
        toast.success(isUpdateMode ? 'Signature updated successfully' : 'Signature created successfully');
        handleEditSignature(selectedEmailUuid); // Refresh list
      }
    } catch (error) {
      console.error('Error saving signature:', error);
      toast.error(error.response?.data?.message || 'Failed to save signature');
    }
  };

  const handleDeleteEmail = async (emailId) => {
    try {
      const res = await axiosPublic.delete(`/tracking/delete-email-config/${emailId}/${selectedOrg.org_id}`, { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } });
      if (res.status == 200) {
        setUserEmails(prev => prev.filter(email => email.uuid !== emailId));

      }
      toast.success('Email account removed');
    } catch (error) {
      console.error('Error deleting email:', error);
      toast.error(error.response.data.message || 'Failed to delete email account');
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    if (field === 'password' && passwordError) {
      setPasswordError('');
    }
  };

  const handlePasswordChange = (value) => {
    if (selectedProvider?.id === 'gmail' && value.length > 16) {
      return;
    }

    handleInputChange('password', value);

    const error = validatePassword(value, selectedProvider);
    setPasswordError(error);
  };

  const goBack = () => {
    if (currentStep === 'manual-form') {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        password: ''
      });
      setPasswordError('');
      setCurrentStep('auth-method');
    } else if (currentStep === 'auth-method') {
      setCurrentStep('provider');
    } else if (currentStep === 'provider') {
      setCurrentStep('list');
    }
  };

  const getProviderIcon = (providerId) => {
    const provider = providers.find(p => p.id === providerId);
    return provider ? provider.icon : <Mail className="text-xs" />;
  };

  const getProviderColor = (providerId) => {
    const provider = providers.find(p => p.id === providerId);
    return provider ? provider.color : 'from-gray-500 to-gray-600';
  };

  const redirectToOnboard = () => {
    router.push('/Home')// Adjust the path as needed
    dispatch(setsection('Onboard'))
  };

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: -20 }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.4
  };

  // Show loading while fetching organizations
  if (orgLoading) {
    return (
      <div className="p-4 flex items-center justify-center">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
          <div className="flex justify-center items-center py-12">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"
            />
            <span className="ml-3 text-gray-600">Loading organizations...</span>
          </div>
        </div>
      </div>
    );
  }

  // Show create organization prompt if no organizations exist
  if (organizations.length === 0) {
    return (
      <div className="p-4 flex items-center justify-center">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Building2 className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">No Organizations Found</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              You need to create an organization before managing email accounts.
              Organizations help you organize and manage your email configurations.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={redirectToOnboard}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center space-x-2 mx-auto"
            >
              <Building2 className="w-5 h-5" />
              <span>Create Organization</span>
              <ExternalLink className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 flex items-center justify-center">
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {/* User Email List */}
          {currentStep === 'list' && (
            <motion.div
              key="list"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              {/* Organization Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Organization
                </label>
                <div className="relative">
                  <button
                    onClick={() => setShowOrgDropdown(!showOrgDropdown)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-left flex items-center justify-between hover:border-gray-400 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <Building2 className="w-5 h-5 text-gray-500" />
                      <span className="text-gray-900 text-xs">
                        {selectedOrg ? selectedOrg.company_name : 'Select an organization'}
                      </span>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${showOrgDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {showOrgDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto"
                    >
                      {organizations.map((org) => (
                        <button
                          key={org.org_id}
                          onClick={() => handleOrgSelect(org)}
                          className="w-full px-4 py-3 text-xs text-left hover:bg-gray-50 flex items-center space-x-3 first:rounded-t-lg last:rounded-b-lg"
                        >
                          <Building2 className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-900">{org.company_name}</span>
                          {selectedOrg?.org_id === org.org_id && (
                            <span className="ml-auto w-2 h-2 bg-blue-500 rounded-full"></span>
                          )}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Main Content - Only show if organization is selected */}
              {selectedOrg ? (
                <>
                  <div className="flex items-center justify-between mb-8 space-x-4">
                    <div className="flex items-center space-x-4">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                        className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center"
                      >
                        <Mail className="w-3 h-3 text-white" />
                      </motion.div>
                      <div>
                        <h1 className="text-sm font-bold text-gray-900">Email Accounts</h1>
                        <p className="text-gray-600 text-xs">Manage email accounts for {selectedOrg.company_name}</p>
                      </div>
                    </div>
                    <motion.button
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setShowInfoPopup(true);
                        setIsPolicyAccepted(false);
                      }}
                      className="text-xs bg-gradient-to-r from-green-500 to-emerald-600 text-white p-3 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center space-x-2"
                    >
                      <Plus className="w-3 h-3" />
                      <span className="font-semibold">Add</span>
                    </motion.button>
                  </div>

                  {loading ? (
                    <div className="flex justify-center py-8">
                      <motion.div
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-8 h-8 border-4 border-blue-500  rounded-full"
                      />
                    </div>
                  ) : userEmails.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center py-6"
                    >
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Mail className="w-5 h-5 text-gray-400" />
                      </div>
                      <h3 className="text-sm font-semibold text-red-900 mb-2">No email accounts yet</h3>
                      <p className="text-gray-600 mb-6 text-xs">Add your first email account to get started</p>
                      <button
                        onClick={() => {
                          setShowInfoPopup(true);
                          setIsPolicyAccepted(false);
                        }}
                        className="text-sm bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow duration-300"
                      >
                        Add Email Account
                      </button>
                    </motion.div>
                  ) : (
                    <div className="space-y-4">
                      {userEmails.map((email, index) => (
                        <motion.div
                          key={email.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="bg-gradient-to-r from-white to-gray-50 rounded-xl p-6 border border-gray-200 hover:shadow-md transition-shadow duration-300"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className={`w-8 h-8 bg-gradient-to-r ${getProviderColor(email.emailProvider)} rounded-lg flex items-center justify-center text-white`}>
                                {getProviderIcon(email.emailProvider)}
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-900 text-xs">
                                  {email.firstName} {email.lastName}
                                </h3>
                                <p className="text-gray-600 text-xs">{email.email}</p>
                                <div className="flex items-center space-x-2 mt-1">
                                  <Calendar className="w-3 h-3 text-gray-400" />
                                  <span className="text-xs text-gray-500">
                                    Added {new Date(email.dateAdded).toLocaleDateString()}
                                  </span>

                                </div>
                                <p className="text-gray-500 text-xs">{email.emailProvider}</p>

                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleEditSignature(email.uuid)}
                                className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                              >
                                <Edit className="w-4 h-4" />
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleDeleteEmail(email.uuid)}
                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
                              >
                                <Trash2 className="w-4 h-4" />
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Building2 className="w-10 h-10 text-blue-600" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">Select an Organization</h3>
                  <p className="text-gray-600 text-xs">Please select an organization from the dropdown above to manage email accounts</p>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Provider Selection */}
          {currentStep === 'provider' && (
            <motion.div
              key="provider"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center"
                  >
                    <Mail className="w-4 h-4 text-white" />
                  </motion.div>
                  <div>
                    <h1 className="text-sm font-bold text-gray-900">Email Settings</h1>
                    <p className="text-gray-600 text-xs">Choose your email provider for {selectedOrg?.company_name}</p>
                  </div>
                </div>
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={goBack}
                  className="p-3 rounded-xl hover:bg-gray-100 transition-colors duration-200 text-gray-600"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              <div className="space-y-4">
                {providers.map((provider, index) => (
                  <motion.button
                    key={provider.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleProviderSelect(provider)}
                    className={`w-full p-4 rounded-xl bg-gradient-to-r ${provider.color} text-white shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center space-x-4`}
                  >
                    <div className="text-white">{provider.icon}</div>
                    <div className="text-left flex-1">
                      <div className="font-semibold text-sm">{provider.name}</div>
                      <div className="text-blue-100 text-xs">{provider.description}</div>
                    </div>
                    <div className="text-blue-100">→</div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Authentication Method Selection */}
          {currentStep === 'auth-method' && (
            <motion.div
              key="auth-method"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="flex items-center mb-6">
                <button
                  onClick={goBack}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors mr-3"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <div>
                  <h1 className="text-sm font-bold text-gray-900">Connect {selectedProvider?.name}</h1>
                  <p className="text-gray-600 text-xs">Choose how you'd like to connect for {selectedOrg?.company_name}</p>
                </div>
              </div>

              <div className="space-y-4">
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleOAuthRedirect}
                  className={`w-full p-4 rounded-xl bg-gradient-to-r ${selectedProvider?.color} text-white shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center justify-between`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="text-white">{selectedProvider?.icon}</div>
                    <div className="text-left">
                      <div className="font-semibold text-sm">Quick Connect</div>
                      <div className="text-blue-100 text-xs">Sign in with {selectedProvider?.name}</div>
                    </div>
                  </div>
                  <div className="text-blue-100">→</div>
                </motion.button>

                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleManualEntry}
                  className="w-full p-4 rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-colors duration-300 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                      <User className="w-4 h-4 text-gray-600" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-gray-900 text-sm">Manual Setup</div>
                      <div className="text-gray-600 text-xs">Enter your credentials manually</div>
                    </div>
                  </div>
                  <div className="text-gray-400">→</div>
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Manual Form */}
          {currentStep === 'manual-form' && (
            <motion.div
              key="manual-form"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="flex items-center mb-6">
                <button
                  onClick={goBack}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors mr-3"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <div>
                  <h1 className="text-sm font-bold text-gray-900">Manual Setup</h1>
                  <p className="text-gray-600 text-xs">Enter your {selectedProvider?.name} credentials for {selectedOrg?.company_name}</p>
                </div>
              </div>

              {selectedProvider?.name === "Gmail" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6"
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                      <span className="text-blue-600 text-sm font-semibold">!</span>
                    </div>
                    <div className="text-xs text-blue-800">
                      <p className="font-medium mb-2">To connect your {selectedProvider?.name} account:</p>
                      <ol className="space-y-1 text-blue-700">
                        <li>1. Go to your Gmail Account's <span className="font-medium text-blue-600">Security Settings</span></li>
                        <li>2. Enable <span className="font-medium text-blue-600">2-step verification</span></li>
                        <li>3. Create an <span className="font-medium text-blue-600">App password</span> (exactly 16 characters)</li>
                        <li className="text-xs text-blue-600 mt-1">Select 'Other' for both App and Device</li>
                      </ol>
                    </div>
                  </div>
                </motion.div>
              )}

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className="w-full px-4 py-3 text-xs rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="John"
                      required
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className="w-full px-4 py-3 text-xs rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="Doe"
                      required
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-3 text-xs rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="john@example.com"
                    required
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {selectedProvider?.id === 'gmail' ? 'App Password (16 characters)' : 'Password'}
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => handlePasswordChange(e.target.value)}
                      className={`w-full px-4 py-3 text-xs rounded-lg border transition-all duration-200 pr-12 ${passwordError
                        ? 'border-red-300 focus:ring-2 focus:ring-red-500 focus:border-transparent'
                        : 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                        }`}
                      placeholder={selectedProvider?.id === 'gmail' ? 'Enter 16-character app password' : 'Enter your password'}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-md hover:bg-gray-100 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5 text-gray-400" />
                      ) : (
                        <Eye className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                  </div>

                  {selectedProvider?.id === 'gmail' && (
                    <div className="flex justify-between items-center mt-1">
                      <span className={`text-xs ${formData.password.length === 16
                        ? 'text-green-600'
                        : formData.password.length > 0
                          ? 'text-orange-600'
                          : 'text-gray-500'
                        }`}>
                        {formData.password.length}/16 characters
                      </span>
                      {formData.password.length === 16 && (
                        <span className="text-xs text-green-600 flex items-center">
                          <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                          Valid length
                        </span>
                      )}
                    </div>
                  )}

                  {/* Error message */}
                  {passwordError && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-2"
                    >
                      <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                      <span className="text-xs text-red-700">{passwordError}</span>
                    </motion.div>
                  )}
                </motion.div>

                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={handleFormSubmit}
                  disabled={passwordError || (selectedProvider?.id === 'gmail' && formData.password.length !== 16)}
                  className={`w-full py-3 text-sm px-6 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 ${passwordError || (selectedProvider?.id === 'gmail' && formData.password.length !== 16)
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : `bg-gradient-to-r ${selectedProvider?.color} text-white`
                    }`}
                >
                  Connect Email Account
                </motion.button>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-center text-gray-500 text-xs mt-4"
              >
                Your credentials are encrypted and stored securely
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Info Popup */}
        {showInfoPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={() => setShowInfoPopup(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full relative overflow-hidden"
            >
              {/* Decorative background element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-8 -mt-8 -z-10" />

              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Privacy Policy & Terms</h2>
              </div>

              <div className="space-y-4 mb-6">
                <p className="text-gray-600 text-sm leading-relaxed">
                  Please review our privacy policy before connecting your email account:
                </p>

                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 h-48 overflow-y-auto text-xs text-gray-600 space-y-2">
                  <p><strong>1. Information We Collect</strong></p>

                  <p>
                    <strong>Personal Information:</strong> Information you voluntarily provide, such as name, email address,
                    company details, phone number, account details, or billing information when you register, contact us,
                    or use our services.
                  </p>

                  <p>
                    <strong>OAuth & Email Data (Limited Access):</strong><br />
                    When you connect your <strong>Google / Microsoft</strong> account :
                    <ul className="list-disc pl-4">
                      <li>We access only the emails sent by our application and the replies to those emails</li>
                      <li>We do not read, store, or access the user’s entire mailbox</li>
                    </ul>
                  </p>

                  <p>
                    <strong>Usage Data:</strong> Automatically collected data such as IP address, device type, browser type,
                    cookies, and usage statistics.
                  </p>

                  <p><strong>2. How We Use Your Information</strong></p>
                  <ul className="list-disc pl-4">
                    <li>Provide and operate our services</li>
                    <li>Send campaign emails on behalf of the user (with consent)</li>
                    <li>Read and respond only to replies related to emails sent by our application</li>
                    <li>Improve product functionality and user experience</li>
                    <li>Communicate service updates, support, and security notices</li>
                    <li>Comply with legal obligations</li>
                  </ul>

                  <p><strong>3. Information Sharing & Disclosure</strong></p>
                  <ul className="list-disc pl-4">
                    <li>We do not sell personal data</li>
                    <li>Data may be shared with trusted service providers only for operational purposes</li>
                    <li>Data may be disclosed if required by law or legal process</li>
                    <li>Third-party integrations occur only with explicit user authorization</li>
                  </ul>

                  <p><strong>4. Data Security</strong></p>
                  <p>
                    We use industry-standard security measures including encryption and secure servers.
                    While we take reasonable precautions, no internet transmission is 100% secure.
                  </p>

                  <p><strong>5. User Rights</strong></p>
                  <ul className="list-disc pl-4">
                    <li>Access, update, or delete your personal data</li>
                    <li>Withdraw consent at any time</li>
                    <li>Restrict or object to certain data processing</li>
                  </ul>
                  <p>
                    To exercise these rights, contact us at:<br />
                    📧 <strong>genquiry@gktech.ai</strong>
                  </p>

                  <p><strong>6. Data Retention</strong></p>
                  <p>
                    We retain personal and OAuth-related data only as long as necessary to provide the service
                    or as required by law.
                  </p>

                  <p><strong>7. International Users</strong></p>
                  <p>
                    Your information may be processed in India or other jurisdictions where we operate.
                  </p>

                  <p><strong>8. Children’s Privacy</strong></p>
                  <p>
                    Our services are not intended for individuals under the age of 16.
                    We do not knowingly collect children’s data.
                  </p>

                  <p><strong>9. Changes to This Policy</strong></p>
                  <p>
                    We may update this Privacy Policy periodically. Updates will be posted on this page
                    with a revised effective date.
                  </p>

                  <p><strong>10. Contact Us</strong></p>
                  <p>
                    📧 <strong>genquiry@gktech.ai</strong>
                  </p>
                </div>


                <label className="flex items-start space-x-3 cursor-pointer p-2 hover:bg-gray-50 rounded-lg transition-colors">
                  <input
                    type="checkbox"
                    checked={isPolicyAccepted}
                    onChange={(e) => setIsPolicyAccepted(e.target.checked)}
                    className="mt-1 w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 select-none">
                    I have read and agree to the Privacy Policy and Terms of Service
                  </span>
                </label>
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowInfoPopup(false)}
                  className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (isPolicyAccepted) {
                      setShowInfoPopup(false);
                      setCurrentStep('provider');
                    }
                  }}
                  disabled={!isPolicyAccepted}
                  className={`flex-1 px-4 py-3 text-white rounded-xl font-semibold transition-all duration-300 text-sm ${isPolicyAccepted
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5'
                    : 'bg-gray-400 cursor-not-allowed opacity-70'
                    }`}
                >
                  Proceed
                </button>
              </div>

              <button
                onClick={() => setShowInfoPopup(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* Signature Modal */}
        {showSignatureModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={() => setShowSignatureModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full relative overflow-hidden"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Edit className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900">Edit Signature</h2>
                  <p className="text-xs text-gray-500">Manage your email signatures</p>
                </div>
                {/* Signature Selector */}
                <select
                  value={selectedSignatureId}
                  onChange={(e) => handleSignatureSelect(e.target.value)}
                  className="px-3 py-2 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white cursor-pointer"
                >
                  <option value="new">+ Add New Signature</option>
                  {signatureList.map((sig) => (
                    <option key={sig.uuid || sig.id} value={sig.uuid || sig.id}>
                      {sig.signatureName || 'Untitled Signature'}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Signature Name
                  </label>
                  <input
                    type="text"
                    value={signatureName}
                    onChange={(e) => setSignatureName(e.target.value)}
                    className="w-full px-4 py-2 text-sm rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="e.g. Primary Campaign Signature"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Signature
                  </label>
                  <div className="h-64 pb-12"> {/* Added pb-12 to account for potential toolbar overflow or sizing issues */}
                    <ReactQuill
                      theme="snow"
                      value={signatureText}
                      onChange={setSignatureText}
                      className="h-full"
                      modules={{
                        toolbar: [
                          [{ 'header': [1, 2, false] }],
                          ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                          [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'indent': '-1' }, { 'indent': '+1' }],
                          ['link', 'image'],
                          ['clean']
                        ],
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 mt-8 pt-4 border-t border-gray-100">
                <button
                  onClick={() => setShowSignatureModal(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveSignature}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm shadow-sm"
                >
                  {isUpdateMode ? 'Update Signature' : 'Save Signature'}
                </button>
              </div>

              <button
                onClick={() => setShowSignatureModal(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
