'use client';

import { motion } from 'framer-motion';
import { FileText, DollarSign, Shield, AlertCircle, Scale, Users } from 'lucide-react';

export default function TermsOfServicePage() {
  const sections = [
    {
      icon: FileText,
      title: 'Acceptance of Terms',
      content: [
        {
          subtitle: '',
          text: 'By accessing and using the JaxonGlobal website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services. We reserve the right to modify these terms at any time, and your continued use of our services constitutes acceptance of any changes.'
        }
      ]
    },
    {
      icon: Users,
      title: 'Services Description',
      content: [
        {
          subtitle: '',
          text: 'JaxonGlobal provides consulting services in AI workflow automation, digital marketing, branding, and related business solutions. We offer custom solutions tailored to each client\'s needs. Specific deliverables, timelines, and pricing are outlined in individual service agreements or proposals.'
        }
      ]
    },
    {
      icon: DollarSign,
      title: 'Payment Terms',
      content: [
        {
          subtitle: 'Pricing and Invoicing',
          text: 'All fees for services are outlined in your service agreement or proposal. Prices are subject to change with 30 days\' notice. Invoices are typically issued upon project milestones or on a recurring basis as agreed upon.'
        },
        {
          subtitle: 'Payment Methods',
          text: 'We accept payment via credit card, bank transfer, or other methods as agreed upon. Payment processing is handled through secure third-party payment processors.'
        },
        {
          subtitle: 'Late Payments',
          text: 'Late payments may be subject to a service charge of 1.5% per month (18% per annum) or the maximum rate permitted by law, whichever is less. We reserve the right to suspend services for accounts with outstanding balances.'
        },
        {
          subtitle: 'Refunds',
          text: 'Refund policies are project-specific and will be outlined in your service agreement. Generally, deposits are non-refundable. Refunds for completed work are evaluated on a case-by-case basis.'
        }
      ]
    },
    {
      icon: Shield,
      title: 'Intellectual Property',
      content: [
        {
          subtitle: 'Ownership',
          text: 'Upon full payment for services, you own the final deliverables created specifically for you. However, we retain ownership of our methodologies, processes, frameworks, and any pre-existing intellectual property used in delivering services.'
        },
        {
          subtitle: 'License to Use',
          text: 'We grant you a non-exclusive, non-transferable license to use any tools, templates, or frameworks we provide as part of our services, solely for your internal business purposes.'
        },
        {
          subtitle: 'Portfolio Rights',
          text: 'We reserve the right to showcase our work for you in our portfolio and marketing materials unless otherwise agreed in writing. We will respect any confidentiality requirements.'
        }
      ]
    },
    {
      icon: AlertCircle,
      title: 'Limitation of Liability',
      content: [
        {
          subtitle: 'Service Quality',
          text: 'We strive to provide high-quality services but make no warranties or guarantees regarding specific results or outcomes. Our services are provided "as is" without warranties of any kind, either express or implied.'
        },
        {
          subtitle: 'Liability Cap',
          text: 'To the maximum extent permitted by law, our total liability for any claims arising from our services shall not exceed the total amount paid by you for the specific services giving rise to the claim.'
        },
        {
          subtitle: 'Indirect Damages',
          text: 'We shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, revenue, data, or business opportunities, even if we have been advised of the possibility of such damages.'
        }
      ]
    },
    {
      icon: Scale,
      title: 'Dispute Resolution',
      content: [
        {
          subtitle: 'Governing Law',
          text: 'These Terms of Service shall be governed by and construed in accordance with the laws of the State of Florida, United States, without regard to its conflict of law provisions.'
        },
        {
          subtitle: 'Arbitration',
          text: 'Any disputes arising from these terms or our services shall first be attempted to be resolved through good-faith negotiation. If negotiation fails, disputes shall be resolved through binding arbitration in Miami, Florida, in accordance with the rules of the American Arbitration Association.'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative py-20 px-6 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Terms of Service
            </h1>
            <p className="text-xl text-purple-100 mb-4">
              Please read these terms carefully before using our services
            </p>
            <p className="text-sm text-purple-200">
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
              These Terms of Service ("Terms") govern your access to and use of JaxonGlobal\'s website, services, and products. By using our services, you agree to be bound by these Terms.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
              These Terms constitute a legally binding agreement between you and JaxonGlobal. If you are entering into these Terms on behalf of a company or other legal entity, you represent that you have the authority to bind such entity to these Terms.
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
                  <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-lg mr-4">
                    <Icon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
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
              Client Responsibilities
            </h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
              <p>
                You agree to: (a) provide accurate and complete information; (b) respond to our requests for information in a timely manner; (c) review and approve deliverables within agreed-upon timeframes; (d) comply with all applicable laws and regulations; and (e) not use our services for any illegal or unauthorized purpose.
              </p>
              <p>
                Delays in your responses or approvals may impact project timelines and may result in additional fees if the project scope needs to be adjusted.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Confidentiality
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Both parties agree to maintain the confidentiality of any proprietary or confidential information disclosed during the course of our engagement. This obligation survives the termination of our agreement. We will not disclose your confidential information to third parties without your consent, except as required by law.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Termination
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Either party may terminate services with written notice as specified in the service agreement. Upon termination, you are responsible for payment of all services rendered up to the termination date.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We reserve the right to terminate services immediately if you breach these Terms or fail to make payments when due.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Modifications to Terms
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We reserve the right to modify these Terms at any time. We will notify you of material changes by posting the updated Terms on our website and updating the "Last updated" date. Your continued use of our services after such modifications constitutes your acceptance of the updated Terms.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-lg shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Contact Us
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              If you have any questions about these Terms of Service, please contact us:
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
