"use client";
import {
  Shield,
  User,
  Globe,
  Database,
  Mail,
  Lock,
  FileText,
  Scale,
} from "lucide-react";
import Navbar from "../../components/Landing/Navbar";
import Footer from "../../components/Landing/Footer";

export default function TermsOfUse() {
  const description =
    'Please read these Terms of Use ("Terms") carefully before accessing or using the AIA Sales Agent website or application (the "Service"), operated by Global Knowledge Technologies ("Company," "we," "our," or "us").';
    
  const sections = [
    {
      icon: <User className="w-8 h-8 text-blue-500" />,
      id: "1",
      title: "Acceptance of Terms",
      content: (
        <p>
          By accessing or using the Service, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree, you must not access or use the Service.
        </p>
      ),
    },
    {
      icon: <FileText className="w-8 h-8 text-green-500" />,
      id: "2",
      title: "Eligibility and Use of the Service",
      content: (
        <ul className="list-disc ml-6 space-y-2">
          <li>You must be at least 18 years of age to use the Service.</li>
          <li>
            You agree to use the Service only for lawful purposes and in compliance with all applicable laws, regulations, and third-party terms.
          </li>
          <li>
            You must not misuse the Service in any manner that could damage, disable, overburden, or impair its operation.
          </li>
        </ul>
      ),
    },
    {
      icon: <Shield className="w-8 h-8 text-purple-500" />,
      id: "3",
      title: "User Accounts and Security",
      content: (
        <ul className="list-disc ml-6 space-y-2">
          <li>You are responsible for maintaining the confidentiality of your login credentials.</li>
          <li>
            You agree to notify us immediately of any unauthorized use of your account or any suspected security breach.
          </li>
          <li>
            We are not responsible for losses resulting from unauthorized account access caused by your failure to safeguard credentials.
          </li>
        </ul>
      ),
    },
    {
      icon: <Database className="w-8 h-8 text-yellow-500" />,
      id: "4",
      title: "Prohibited Conduct",
      content: (
        <>
          <p className="mb-2">You agree not to:</p>
          <ul className="list-disc ml-6 space-y-2">
            <li>Violate any applicable laws or regulations</li>
            <li>Infringe or misappropriate intellectual property or proprietary rights</li>
            <li>Attempt unauthorized access to systems, networks, or data</li>
            <li>Interfere with or disrupt the security or integrity of the Service</li>
            <li>Use the Service to distribute spam, malware, or harmful or deceptive content</li>
          </ul>
        </>
      ),
    },
    {
      icon: <Globe className="w-8 h-8 text-teal-500" />,
      id: "5",
      title: "Intellectual Property Rights",
      content: (
        <>
          <p className="mb-2">
            All content, software, designs, trademarks, and related materials provided through the Service, excluding user-provided content, are the property of Global Knowledge Technologies or its licensors and are protected by applicable intellectual property laws.
          </p>
          <p>No rights are granted to you except as expressly stated in these Terms.</p>
        </>
      ),
    },
    {
      icon: <Lock className="w-8 h-8 text-red-500" />,
      id: "6",
      title: "Disclaimer of Warranties",
      content: (
        <p>
          The Service is provided on an "as is" and "as available" basis, without warranties of any kind, whether express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement.
        </p>
      ),
    },
    {
      icon: <Shield className="w-8 h-8 text-purple-500" />,
      id: "7",
      title: "Limitation of Liability",
      content: (
        <p>
          To the maximum extent permitted by law, Global Knowledge Technologies shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Service.
        </p>
      ),
    },
    {
      icon: <User className="w-8 h-8 text-blue-500" />,
      id: "8",
      title: "Suspension and Termination",
      content: (
        <p>
          We reserve the right to suspend or terminate your access to the Service at our discretion, without prior notice, if you violate these Terms or misuse the Service.
        </p>
      ),
    },
    {
      icon: <Globe className="w-8 h-8 text-teal-500" />,
      id: "9",
      title: "Governing Law and Jurisdiction",
      content: (
        <>
          <p className="mb-2">
            These Terms are governed by and construed in accordance with the laws of India.
          </p>
          <p>
            Courts located in Bangalore, India, shall have exclusive jurisdiction over any disputes arising under these Terms.
          </p>
        </>
      ),
    },
    {
      icon: <FileText className="w-8 h-8 text-green-500" />,
      id: "10",
      title: "Updates to These Terms",
      content: (
        <p>
          We may revise these Terms from time to time. Updated versions will be posted on this page with a revised effective date. Continued use of the Service constitutes acceptance of the updated Terms.
        </p>
      ),
    },
    {
      icon: <Mail className="w-8 h-8 text-pink-500" />,
      id: "11",
      title: "Contact Information",
      content: (
        <>
          <p className="mb-2">For questions regarding these Terms, please contact:</p>
          <p>
            📧{" "}
            <a href="mailto:genquiry@gktech.ai" className="text-blue-600 underline">
              genquiry@gktech.ai
            </a>
          </p>
          <p className="mt-2">Address:</p>
          <p>Global Knowledge Technologies</p>
          <p>1st Floor, 81,</p>
          <p>The Hulkul, 37,</p>
          <p>Lavelle Road, Shanthala Nagar,</p>
          <p>Bangalore - 560001</p>
        </>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#f2fdfb] mx-auto">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 pt-32 space-y-6 mb-4">
        <div className="flex gap-3 items-center mb-6">
          <Scale
            color="blue"
            size={40}
            opacity={70}
            className="bg-blue-100 rounded-sm p-2"
          />
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Terms of Use
            </h1>
            <p className="text-sm text-gray-500 mt-1">AIA Sales Agent — Global Knowledge Technologies</p>
          </div>
        </div>

        <p className="text-gray-600 leading-relaxed">
          {description}
        </p>
          {sections.map((section, index) => (
          <div
            key={index}
            className="rounded-2xl p-2 md:p-2 flex flex-col gap-4 items-start"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="flex items-center justify-center w-10 h-10 text-blue-600 font-bold bg-blue-100 rounded-md">
                {section.id}
              </span>
              <h2 className="text-xl font-semibold text-gray-700">
                {section.title}
              </h2>
            </div>

            <div className="text-gray-600 space-y-2">{section.content}</div>
          </div>
        ))}
         </div>
         <Footer/>
       </div>
  )
  };