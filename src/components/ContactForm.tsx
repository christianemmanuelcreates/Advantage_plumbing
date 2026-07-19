import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { BUSINESS_INFO } from '../data/businessInfo';

interface ContactFormData {
  fullName: string;
  phone: string;
  message: string;
  smsConsent: boolean;
  source?: string;
}

interface ContactFormProps {
  source?: string;
  onSubmitSuccess?: () => void;
  onSubmitError?: (error: string) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  source = 'contact_form',
  onSubmitSuccess,
  onSubmitError
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    try {
      // Add source to form data
      const formData = {
        ...data,
        source,
        timestamp: new Date().toISOString(),
        page: window.location.pathname
      };

      // Submit to Bolt Database (or your backend endpoint)
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      // Track conversion
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'contact_form_submission', {
          source,
          page: window.location.pathname
        });
      }

      setIsSubmitted(true);
      reset();
      
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
    } catch (error) {
      console.error('Form submission error:', error);
      const errorMessage = 'There was an error submitting your request. Please call us directly at (615) 781-1239.';
      
      if (onSubmitError) {
        onSubmitError(errorMessage);
      } else {
        alert(errorMessage);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="contact-form-container">
        <div className="success-message">
          <h3 style={{ color: '#10B981', marginBottom: '1rem' }}>Thank You!</h3>
          <p style={{ marginBottom: '2rem' }}>
            We've received your request and will contact you within 24 hours to schedule your free estimate.
          </p>
          <p style={{ fontWeight: 600, color: '#FF6B1A' }}>
            Need immediate help?{' '}
            <a href="tel:6157811239" style={{ color: '#FF6B1A' }}>
              Call (615) 781-1239
            </a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-form-container" id="contactForm">
      <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
        <h3 className="form-title">Get Your Risk-Free Estimate</h3>
        <p className="form-subtitle">
          No obligation • Free quotes • {BUSINESS_INFO.tagline}
        </p>

        <div className="form-group">
          <input
            {...register('fullName', { required: 'Full name is required' })}
            type="text"
            placeholder="Your Full Name"
            className={`form-input ${errors.fullName ? 'error' : ''}`}
          />
          {errors.fullName && (
            <span className="error-message">{errors.fullName.message}</span>
          )}
        </div>

        <div className="form-group">
          <input
            {...register('phone', {
              required: 'Phone number is required',
              pattern: {
                value: /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/,
                message: 'Please enter a valid phone number'
              }
            })}
            type="tel"
            placeholder="(615) 555-1234"
            className={`form-input ${errors.phone ? 'error' : ''}`}
          />
          {errors.phone && (
            <span className="error-message">{errors.phone.message}</span>
          )}
        </div>

        <div className="form-group">
          <textarea
            {...register('message', { required: 'Please describe your plumbing issue' })}
            placeholder="Describe your plumbing issue..."
            rows={4}
            className={`form-input form-textarea ${errors.message ? 'error' : ''}`}
          />
          {errors.message && (
            <span className="error-message">{errors.message.message}</span>
          )}
        </div>

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              {...register('smsConsent', { required: 'SMS consent is required' })}
              type="checkbox"
              className="checkbox-input"
            />
            <span className="checkbox-text">
              I agree to receive SMS communications about my plumbing service request
            </span>
          </label>
          {errors.smsConsent && (
            <span className="error-message">{errors.smsConsent.message}</span>
          )}
        </div>

        <button
          type="submit"
          className="submit-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Get My Free Quote'}
        </button>

        <p className="form-note">
          By submitting this form, you agree to our terms and privacy policy.
        </p>
      </form>
    </div>
  );
};