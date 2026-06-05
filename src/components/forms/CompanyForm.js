'use client';

import React, { useEffect, useState } from 'react';
import { useOnboarding } from '../../app/context/onboardingContext';

const CompanyForm = ({ errors = {}, onValidationChange, onNextButtonDisable }) => {
  const { formData, updateMultipleFields } = useOnboarding();
  const [isCheckingUrl, setIsCheckingUrl] = useState(false);
  const [urlError, setUrlError] = useState('');
  const [isUrlValid, setIsUrlValid] = useState(true);

  const fields = [
    { key: 'company_name', label: 'Company Name', required: true, placeholder: 'Enter your company name', colSpan: 'md:col-span-1' },
    { key: 'company_website', label: 'Website URL', placeholder: 'https://yourcompany.com', colSpan: 'md:col-span-1' },
    { key: 'industry', label: 'Industry', placeholder: 'e.g. Technology, Healthcare, Finance...', colSpan: 'md:col-span-1' },
    { key: 'company_mission_statement', label: 'Company Mission Statement', placeholder: 'Describe your company mission and values...', colSpan: 'md:col-span-2' },
    { key: 'company_bio', label: 'Company Bio', placeholder: 'Brief description of your company...', colSpan: 'md:col-span-1' },
    { key: 'growth_stages', label: 'Growth Stage', placeholder: 'e.g. startup, scaleup, enterprise...', colSpan: 'md:col-span-1' },
    { key: 'geographic_footprint', label: 'Geographic Footprint', placeholder: 'e.g. local, regional, national, global...', colSpan: 'md:col-span-2' },
    { key: 'geographic_details', label: 'Geographic Details', placeholder: 'Specific regions/countries you operate in...', colSpan: 'md:col-span-2' },
    { key: 'KPIs', label: 'Key Performance Indicators', placeholder: 'What metrics do you track for success?', colSpan: 'md:col-span-1' },
    { key: 'target_industries', label: 'Target Industries', placeholder: 'Which industries do you primarily serve?', colSpan: 'md:col-span-1' },
    { key: 'target_sub_industries', label: 'Target Sub-Industries', placeholder: 'Any specific sub-industries or niches?', colSpan: 'md:col-span-1' },
    { key: 'company_size', label: 'Company Size', placeholder: 'e.g. 1-10, 11-50, 50+', colSpan: 'md:col-span-1' }
  ];

  useEffect(() => {
    const initialData = fields.reduce((acc, field) => {
      acc[field.key] = formData.organizationData?.[field.key] || '';
      return acc;
    }, {});

    updateMultipleFields({
      organizationData: initialData
    });
  }, []);

  useEffect(() => {
    // Notify parent about next button state
    if (onNextButtonDisable) {
      const websiteUrl = formData.organizationData?.company_website || '';
      const shouldDisable = websiteUrl.trim() !== '' && !isUrlValid;
      onNextButtonDisable(shouldDisable);
    }
  }, [isUrlValid, formData.organizationData?.company_website, onNextButtonDisable]);

  const checkUrlUniqueness = async (url) => {
    if (!url || url.trim() === '') {
      setUrlError('');
      setIsUrlValid(true);
      if (onValidationChange) onValidationChange(true);
      return;
    }

    setIsCheckingUrl(true);
    setUrlError('');

    try {
      // Get auth token from localStorage or your auth context
      const authToken = localStorage.getItem('token') || '';

      const response = await fetch('http://192.168.10.57:4005/onboarding/checkunique', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`,
        },
        body: JSON.stringify({ url: url.trim() }),
      });

      if (response.status === 400) {
        setUrlError('This website URL is already registered. Please use a different URL.');
        setIsUrlValid(false);
        if (onValidationChange) onValidationChange(false);
      } else if (response.status === 200) {
        setUrlError('');
        setIsUrlValid(true);
        if (onValidationChange) onValidationChange(true);
      } else {
        setUrlError('Unable to verify URL. Please try again.');
        setIsUrlValid(false);
        if (onValidationChange) onValidationChange(false);
      }
    } catch (error) {
      console.error('Error checking URL uniqueness:', error);
      setUrlError('Network error. Please check your connection and try again.');
      setIsUrlValid(false);
      if (onValidationChange) onValidationChange(false);
    } finally {
      setIsCheckingUrl(false);
    }
  };

  const handleInputChange = (key, value) => {
    const sanitizedValue = value === undefined || value === null ? "" : value;
    
    const updatedData = {
      organizationData: {
        ...formData.organizationData,
        [key]: sanitizedValue
      }
    };
    
    updateMultipleFields(updatedData);

    // Reset URL validation state when user starts typing in URL field
    if (key === 'company_website') {
      setIsUrlValid(true);
      setUrlError('');
    }
  };

  const handleBlur = (key, value) => {
    // Check URL uniqueness when user moves to next field after filling URL
    if (key === 'company_website' && value && value.trim() !== '') {
      checkUrlUniqueness(value);
    }
  };

  const handleKeyDown = (e, key, value) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Prevent form submission
      e.target.blur(); // Trigger blur to run validation
    }
  };

  const websiteUrl = formData.organizationData?.company_website || '';
  const shouldDisableOtherFields = websiteUrl.trim() !== '' && !isUrlValid;

  return (
    <div className='space-y-6'>
      <div className="flex justify-between items-center">
        <h2 className="text-sm font-semibold">Competitive Context</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-black">
        {fields.map((field, index) => {
          const value = formData.organizationData?.[field.key] || '';
          const error = errors[field.key];
          const isWebsiteField = field.key === 'company_website';
          const displayError = isWebsiteField ? (urlError || error) : error;
          const isFieldDisabled = !isWebsiteField && shouldDisableOtherFields;

          return (
            <div
              key={field.key}
              className={`${field.colSpan} transition-all duration-300 animate-fade-in-up`}
              style={{ animationDelay: `${index * 100 + 600}ms` }}
            >
              <label className="block text-sm mb-2">
                {field.label}
                {field.required && <span className="text-red-400 ml-1">*</span>}
                {isWebsiteField && isCheckingUrl && (
                  <span className="ml-2 text-xs text-blue-500">Checking...</span>
                )}
              </label>
              <input
                type="text"
                value={value}
                onChange={(e) => handleInputChange(field.key, e.target.value)}
                onBlur={(e) => handleBlur(field.key, e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, field.key, e.target.value)}
                placeholder={field.placeholder}
                disabled={isFieldDisabled || (isWebsiteField && isCheckingUrl)}
                className={`w-full px-4 py-2 text-xs placeholder:text-sm backdrop-blur-sm border rounded-xl transition-all duration-300 resize-none ${
                  displayError ? 'border-red-500' : 'border-slate-600/50'
                } ${(isFieldDisabled || (isWebsiteField && isCheckingUrl)) ? 'opacity-50 cursor-not-allowed bg-gray-100' : ''}`}
              />
              {displayError && (
                <p className="text-xs text-red-500 mt-1">{displayError}</p>
              )}
              {/* {isWebsiteField && !urlError && !isCheckingUrl && value && isUrlValid && (
                <p className="text-xs text-green-600 mt-1">✓ URL is available</p>
              )} */}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CompanyForm;