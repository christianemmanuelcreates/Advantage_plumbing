// Contact Form Service for Bolt Database Integration

export interface ContactFormData {
  fullName: string;
  phone: string;
  message: string;
  smsConsent: boolean;
  source?: string;
  timestamp?: string;
  page?: string;
}

export interface ContactSubmissionResponse {
  success: boolean;
  message: string;
  id?: string;
}

/**
 * Submit contact form data to Bolt Database
 * This will be replaced with actual Bolt Database integration
 */
export const submitContactForm = async (data: ContactFormData): Promise<ContactSubmissionResponse> => {
  try {
    // For now, we'll simulate the API call
    // Replace this with actual Bolt Database endpoint
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...data,
        timestamp: data.timestamp || new Date().toISOString(),
        page: data.page || window.location.pathname
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Contact form submission error:', error);
    
    // Fallback: Log to console or send to analytics
    console.log('Contact Form Data (would be sent to Bolt DB):', data);
    
    return {
      success: false,
      message: 'There was an error submitting your request. Please call us directly at (615) 781-1239.'
    };
  }
};

/**
 * Track conversion events
 */
export const trackConversion = (eventName: string, data: Record<string, any>) => {
  // Google Analytics 4
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, data);
  }

  // Custom analytics or Bolt Analytics
  console.log(`Conversion Event: ${eventName}`, data);
};