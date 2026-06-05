'use client';
 
import { createContext, useContext, useReducer } from 'react';
 
const OnboardingContext = createContext();
 
const initialState = {
  currentStep: 1,
  formData: {},
  uploadedFile: null, // Single file field
  isLoading: false,
  isComplete: false
};
 
function onboardingReducer(state, action) {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, currentStep: action.payload };
    case 'UPDATE_FORM_DATA':
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value
        }
      };
    case 'UPDATE_MULTIPLE_FIELDS':
      return {
        ...state,
        formData: {
          ...state.formData,
          ...action.payload
        }
      };
    case 'UPLOAD_FILE':
      return {
        ...state,
        uploadedFile: action.payload
      };
    case 'REMOVE_FILE':
      return {
        ...state,
        uploadedFile: null
      };
    case 'UPDATE_FILE_STATUS':
      return {
        ...state,
        uploadedFile: state.uploadedFile
          ? { ...state.uploadedFile, status: action.status, error: action.error }
          : null
      };
    case 'CLEAR_FILE':
      return {
        ...state,
        uploadedFile: null
      };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'COMPLETE_ONBOARDING':
      return { ...state, isComplete: true, isLoading: false };
    case 'RESET_ONBOARDING':
      return initialState;
    default:
      return state;
  }
}
 
export function OnboardingProvider({ children }) {
  const [state, dispatch] = useReducer(onboardingReducer, initialState);
 
  const setStep = (step) => {
    dispatch({ type: 'SET_STEP', payload: step });
  };

  const updateFormData = (field, value) => {
    dispatch({ type: 'UPDATE_FORM_DATA', field, value });
  };
 
  const updateMultipleFields = (data) => {
    dispatch({ type: 'UPDATE_MULTIPLE_FIELDS', payload: data });
  };

  const uploadFile = (file) => {
    const fileData = {
      id: Date.now() + Math.random(), // Simple ID generation
      file: file,
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'uploading', // 'uploading', 'completed', 'error'
      uploadedAt: new Date().toISOString(),
      error: null
    };
    dispatch({ type: 'UPLOAD_FILE', payload: fileData });
    return fileData.id;
  };

  const removeFile = () => {
    dispatch({ type: 'REMOVE_FILE' });
  };

  const updateFileStatus = (status, error = null) => {
    dispatch({ type: 'UPDATE_FILE_STATUS', status, error });
  };

  const clearFile = () => {
    dispatch({ type: 'CLEAR_FILE' });
  };
 
  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };
 
  const completeOnboarding = () => {
    dispatch({ type: 'COMPLETE_ONBOARDING' });
  };
 
  const resetOnboarding = () => {
    dispatch({ type: 'RESET_ONBOARDING' });
  };
 
  const value = {
    ...state,
    setStep,
    updateFormData,
    updateMultipleFields,
    uploadFile,
    removeFile,
    updateFileStatus,
    clearFile,
    setLoading,
    completeOnboarding,
    resetOnboarding,
  };
 
  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
}
 
export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
}