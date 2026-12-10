/**
 * Google Analytics 4 utility functions
 * Use these functions to track custom events throughout your app
 */

// Track a custom event
export const trackEvent = (eventName: string, eventParams?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, eventParams);
  }
};

// Track page views (useful for client-side navigation)
export const trackPageView = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'G-6VRTX9EFQT', {
      page_path: url,
    });
  }
};

// Common event tracking helpers
export const analytics = {
  // Track button clicks
  trackButtonClick: (buttonName: string, additionalData?: Record<string, any>) => {
    trackEvent('button_click', {
      button_name: buttonName,
      ...additionalData,
    });
  },

  // Track form submissions
  trackFormSubmit: (formName: string, additionalData?: Record<string, any>) => {
    trackEvent('form_submit', {
      form_name: formName,
      ...additionalData,
    });
  },

  // Track link clicks
  trackLinkClick: (linkText: string, linkUrl: string, additionalData?: Record<string, any>) => {
    trackEvent('link_click', {
      link_text: linkText,
      link_url: linkUrl,
      ...additionalData,
    });
  },

  // Track blog post views
  trackBlogView: (postTitle: string, postSlug: string) => {
    trackEvent('blog_view', {
      post_title: postTitle,
      post_slug: postSlug,
    });
  },

  // Track contact form submissions
  trackContactSubmit: (serviceInterest: string) => {
    trackEvent('contact_submit', {
      service_interest: serviceInterest,
    });
  },

  // Track chatbot interactions
  trackChatbotMessage: (messageType: 'user' | 'ai', messageLength: number) => {
    trackEvent('chatbot_interaction', {
      message_type: messageType,
      message_length: messageLength,
    });
  },

  // Track service card clicks
  trackServiceClick: (serviceName: string) => {
    trackEvent('service_click', {
      service_name: serviceName,
    });
  },
};

// Type definitions for gtag
declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js',
      targetId: string | Date,
      config?: Record<string, any>
    ) => void;
  }
}
