'use client';

import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Database, Cookie, Mail } from 'lucide-react';

export default function PrivacyPolicyPage() {
  const sections = [
    {
      icon: Database,
      title: 'Information We Collect',
      content: [
        {
          subtitle: 'Personal Information',
          text: 'We collect information you provide directly to us, including your name, email address, company name, phone number, and any other information you choose to provide when you contact us or use our services.'
        },
        {
          subtitle: 'Payment Information',
          text: 'When you make a purchase, we collect payment information through secure third-party payment processors. We do not store your complete credit card information on our servers.'
        },
        {
          subtitle: 'Usage Information',
          text: 'We automatically collect certain information about your device and how you interact with our website, including IP address, browser type, pages visited, and time spent on pages.'
        }
      ]
    },
    {
      icon: Eye,
      title: 'How We Use Your Information',
      content: [
        {
          subtitle: '',
          text: 'We use the information we collect to: provide, maintain, and improve our services; process transactions and send related information; respond to your comments and questions; send you technical notices and support messages; communicate with you about products, services, and events; monitor and analyze trends and usage; detect, prevent, and address technical issues; and comply with legal obligations.'
        }
      ]
    },
    {
      icon: Lock,
      title: 'Data Security',
      content: [
        {
          subtitle: '',
          text: 'We take reasonable measures to protect your information from unauthorized access, use, or disclosure. However, no internet transmission is ever fully secure or error-free. We use industry-standard encryption for sensitive data transmission and storage.'
        }
      ]
    },
    {
      icon: Cookie,
      title: 'Cookies and Tracking',
      content: [
        {
          subtitle: '',
          text: 'We use cookies and similar tracking technologies to track activity on our website and hold certain information. Cookies are files with small amounts of data. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.'
        }
      ]
    },
    {
      icon: Shield,
      title: 'Third-Party Services',
      content: [
        {
          subtitle: 'Analytics',
          text: 'We use Google Analytics to understand how visitors use our website. Google Analytics collects information anonymously and reports website trends without identifying individual visitors.'
        },
        {
          subtitle: 'Payment Processing',
          text: 'Payment transactions are processed through secure third-party payment processors. These processors have their own privacy policies and we encourage you to review them.'
        },
        {
          subtitle: 'Cloud Storage',
          text: 'We use secure cloud storage services (AWS S3) to store files and data. These services maintain high security standards and comply with industry regulations.'
        }
      ]
    },
    {
      icon: Mail,
      title: 'Your Rights',
      content: [
        {
          subtitle: '',
          text: 'You have the right to: access the personal information we hold about you; request correction of inaccurate information; request deletion of your information; object to processing of your information; request restriction of processing; request transfer of your information; and withdraw consent at any time. To exercise these rights, please contact us at info@jaxonglobal.com.'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Privacy Policy
            </h1>
            <p className="text-xl text-blue-100 mb-4">
              Your privacy is important to us
            </p>
            <p className="text-sm text-blue-200">
              Last updated: January 8, 2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8"
          >
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              JaxonGlobal ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <span className="font-semibold">jaxonglobal.com</span> and use our services.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
              Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the website or use our services.
            </p>
          </motion.div>

          {/* Sections */}
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * (index + 3) }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8"
              >
                <div className="flex items-center mb-6">
                  <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg mr-4">
                    <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {section.title}
                  </h2>
                </div>

                {section.content.map((item, idx) => (
                  <div key={idx} className={idx > 0 ? 'mt-6' : ''}>
                    {item.subtitle && (
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                        {item.subtitle}
                      </h3>
                    )}
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </motion.div>
            );
          })}

          {/* Additional Sections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Children's Privacy
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Changes to This Privacy Policy
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. You are advised to review this Privacy Policy periodically for any changes.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-lg shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Contact Us
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              If you have questions or concerns about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="space-y-2 text-gray-700 dark:text-gray-300">
              <p className="flex flex-wrap">
                <span className="font-semibold mr-2">Email:</span>
                <span>info@jaxonglobal.com</span>
              </p>
              <p className="flex flex-wrap">
                <span className="font-semibold mr-2">Address:</span>
                <span>2401 NW 23rd Street, Miami, FL 33142</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
