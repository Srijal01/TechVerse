import Link from 'next/link'

export const metadata = {
  title: 'Terms of Service - TechVerse Blog',
  description: 'Read the terms and conditions for using TechVerse Blog.',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-300 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">Terms of Service</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Last updated: November 20, 2024
          </p>
        </div>
      </section>

      {/* Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Agreement to Terms
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              These Terms of Service ("Terms") govern your access to and use of the TechVerse website and services (collectively, the "Service"). By accessing or using the Service, you agree to be bound by these Terms.
            </p>
            <p className="text-gray-700 leading-relaxed">
              If you do not agree to these Terms, you may not access or use the Service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Use of the Service
            </h2>
            
            <h3 className="text-2xl font-bold mb-3 text-gray-800">Acceptable Use</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              You agree to use the Service only for lawful purposes and in accordance with these Terms. You agree not to:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-700">
              <li>Use the Service in any way that violates any applicable law or regulation</li>
              <li>Impersonate or attempt to impersonate TechVerse, a TechVerse employee, another user, or any other person or entity</li>
              <li>Engage in any conduct that restricts or inhibits anyone's use or enjoyment of the Service</li>
              <li>Use any robot, spider, or other automatic device to access the Service for any purpose without our express written permission</li>
              <li>Introduce any viruses, trojan horses, worms, or other material that is malicious or technologically harmful</li>
              <li>Attempt to gain unauthorized access to any part of the Service</li>
            </ul>

            <h3 className="text-2xl font-bold mb-3 text-gray-800">User Accounts</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              To access certain features of the Service, you may be required to create an account. You are responsible for:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>Maintaining the confidentiality of your account credentials</li>
              <li>All activities that occur under your account</li>
              <li>Notifying us immediately of any unauthorized use of your account</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Intellectual Property Rights
            </h2>
            
            <h3 className="text-2xl font-bold mb-3 text-gray-800">Our Content</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              The Service and its entire contents, features, and functionality (including but not limited to all information, software, text, displays, images, video, and audio) are owned by TechVerse, its licensors, or other providers and are protected by copyright, trademark, patent, trade secret, and other intellectual property laws.
            </p>

            <h3 className="text-2xl font-bold mb-3 text-gray-800">User Content</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              By posting, uploading, or submitting any content to the Service (including comments), you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, adapt, publish, translate, and distribute such content in any media.
            </p>
            <p className="text-gray-700 leading-relaxed">
              You represent and warrant that you own or have the necessary rights to all content you submit and that such content does not violate any third-party rights.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Comments and User Content
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We may provide features that allow you to post comments or other content. When submitting content, you agree that:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>Your content will not contain material that is defamatory, offensive, or otherwise objectionable</li>
              <li>Your content will not violate any law or infringe upon the rights of any third party</li>
              <li>Your content will not contain any viruses or malicious code</li>
              <li>You will not use false email addresses or impersonate any person or entity</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to remove any content that violates these Terms or that we find objectionable.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Third-Party Links
            </h2>
            <p className="text-gray-700 leading-relaxed">
              The Service may contain links to third-party websites or services that are not owned or controlled by TechVerse. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party websites or services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Disclaimer of Warranties
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>The accuracy, reliability, or completeness of any content</li>
              <li>The availability or uninterrupted access to the Service</li>
              <li>The absence of viruses or other harmful components</li>
              <li>The suitability of the Service for any particular purpose</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Limitation of Liability
            </h2>
            <p className="text-gray-700 leading-relaxed">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, TECHVERSE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES RESULTING FROM YOUR ACCESS TO OR USE OF THE SERVICE.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Indemnification
            </h2>
            <p className="text-gray-700 leading-relaxed">
              You agree to indemnify, defend, and hold harmless TechVerse and its officers, directors, employees, and agents from any claims, liabilities, damages, losses, and expenses arising out of or in any way connected with your access to or use of the Service or your violation of these Terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Termination
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We may terminate or suspend your account and access to the Service immediately, without prior notice or liability, for any reason, including if you breach these Terms. Upon termination, your right to use the Service will immediately cease.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Changes to Terms
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days' notice before any new terms take effect. Your continued use of the Service after such changes constitutes your acceptance of the new Terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Governing Law
            </h2>
            <p className="text-gray-700 leading-relaxed">
              These Terms shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Contact Us
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              If you have any questions about these Terms, please contact us:
            </p>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6">
              <p className="text-gray-700 mb-2">
                <strong>Email:</strong> <a href="mailto:info@techverse.com" className="text-blue-600 hover:underline">info@techverse.com</a>
              </p>
              <p className="text-gray-700">
                <strong>Address:</strong> Kathmandu, Nepal
              </p>
            </div>
          </section>
        </div>
      </article>
    </div>
  )
}
