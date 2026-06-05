"use client";
import {
  Shield,
  User,
  Globe,
  Database,
  Mail,
  Lock,
  FileText,
  ShieldAlert,
} from "lucide-react";
import Navbar from "../../components/Landing/Navbar";
import Footer from "../../components/Landing/Footer";

export default function PrivacyPolicy() {
  const description =
    'Global Knowledge Technologies ("Company," "we," "our," or "us") operates the AIA Sales Agent application ("Application"). This Privacy Policy describes how we collect, use, store, and protect information when users access or use the Application, including when authentication is performed through Google or Microsoft (Outlook) services.';

  const sections = [
    {
      icon: <User className="w-8 h-8 text-blue-500" />,
      id: "1",
      title: "Information We Collect",
      content: (
        <>
          <p className="font-semibold mb-2">1.1 Third-Party Account Information</p>
          <p className="mb-3">
            When you authenticate using a Google or Microsoft (Outlook) account, we may access limited information as explicitly authorized by you through the applicable consent screen. This information may include:
          </p>
          <ul className="list-disc ml-6 space-y-2 mb-3">
            <li>Name</li>
            <li>Email address</li>
            <li>Basic profile details</li>
            <li>Other account data strictly required to provide the Application's features, based on approved scopes</li>
          </ul>
          <p className="mb-3">We do not collect or store account passwords.</p>
          
          <p className="font-semibold mb-2">1.2 Application Usage Information</p>
          <p className="mb-2">We may collect non-personal technical and usage data, including:</p>
          <ul className="list-disc ml-6 space-y-2">
            <li>Log and diagnostic data</li>
            <li>Device, browser, and operating system information</li>
            <li>Interaction data within the Application</li>
          </ul>
          <p className="mt-3">This information is used solely for operational, security, and improvement purposes.</p>
        </>
      ),
    },
    {
      icon: <FileText className="w-8 h-8 text-green-500" />,
      id: "2",
      title: "Use of Information",
      content: (
        <>
          <p className="mb-2">We use collected information only to:</p>
          <ul className="list-disc ml-6 space-y-2">
            <li>Authenticate users</li>
            <li>Provide and operate the AIA Sales Agent</li>
            <li>Enable user-requested sales and productivity features</li>
            <li>Maintain application security and reliability</li>
            <li>Improve functionality and user experience</li>
          </ul>
          <p className="mt-3">We do not use personal data for advertising, marketing, or profiling.</p>
        </>
      ),
    },
    {
      icon: <Shield className="w-8 h-8 text-purple-500" />,
      id: "3",
      title: "Data Sharing and Disclosure",
      content: (
        <>
          <p className="mb-2">We do not sell, rent, or trade personal information.</p>
          <p className="mb-2">Information may be disclosed only:</p>
          <ul className="list-disc ml-6 space-y-2">
            <li>When required by applicable law, regulation, or legal process</li>
            <li>To protect the rights, property, or safety of users or the Company</li>
            <li>To trusted service providers who assist in operating the Application, under strict confidentiality and data-protection obligations</li>
          </ul>
        </>
      ),
    },
    {
      icon: <Globe className="w-8 h-8 text-teal-500" />,
      id: "4",
      title: "Google and Microsoft API Data Use",
      content: (
        <>
          <p className="font-semibold mb-2">4.1 Google API Services</p>
          <p className="mb-3">
            The Application's use and transfer of information received from Google APIs complies with the Google API Services User Data Policy, including the Limited Use requirements. Google user data is accessed and used solely to provide user-requested functionality.
          </p>
          
          <p className="font-semibold mb-2">4.2 Microsoft API Services</p>
          <p>
            The Application's use of information received from Microsoft APIs, including Microsoft Graph and Outlook services, complies with applicable Microsoft data protection and privacy requirements. Microsoft user data is used only for the intended Application features.
          </p>
        </>
      ),
    },
    {
      icon: <Lock className="w-8 h-8 text-red-500" />,
      id: "5",
      title: "Data Retention and Security",
      content: (
        <>
          <p className="mb-3">
            We retain personal information only for as long as necessary to provide the Application's services or to comply with legal obligations.
          </p>
          <p>
            We implement reasonable technical and organizational measures to protect information against unauthorized access, alteration, disclosure, or destruction.
          </p>
        </>
      ),
    },
    {
      icon: <Database className="w-8 h-8 text-yellow-500" />,
      id: "6",
      title: "User Rights and Controls",
      content: (
        <>
          <p className="mb-2">Users may:</p>
          <ul className="list-disc ml-6 space-y-2 mb-3">
            <li>Revoke Google account access via Google Account permissions</li>
            <li>Revoke Microsoft account access via Microsoft Account permissions</li>
            <li>Request deletion of their data by contacting us</li>
          </ul>
          <p>Requests will be handled in accordance with applicable laws.</p>
        </>
      ),
    },
    {
      icon: <User className="w-8 h-8 text-blue-500" />,
      id: "7",
      title: "Children's Privacy",
      content: (
        <p>
          The Application is not intended for use by individuals under the age of 13. We do not knowingly collect personal information from children. If such data is discovered, it will be promptly deleted.
        </p>
      ),
    },
    {
      icon: <FileText className="w-8 h-8 text-green-500" />,
      id: "8",
      title: "Changes to This Privacy Policy",
      content: (
        <p>
          We may update this Privacy Policy from time to time. Any changes will be posted on this page with a revised effective date.
        </p>
      ),
    },
    {
      icon: <Mail className="w-8 h-8 text-pink-500" />,
      id: "9",
      title: "Contact Information",
      content: (
        <>
          <p className="mb-2">
            For questions or concerns regarding this Privacy Policy or data practices, contact:
          </p>
          <p className="font-semibold">Global Knowledge Technologies</p>
          <p>Website: <a href="https://globalknowledgetech.com" className="text-blue-600 underline">https://globalknowledgetech.com</a></p>
          <p>
            Email: <a href="mailto:genquiry@gktech.ai" className="text-blue-600 underline">genquiry@gktech.ai</a>
          </p>
          <p className="mt-2">Address:</p>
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
          <ShieldAlert
            color="blue"
            size={40}
            opacity={70}
            className="bg-blue-100 rounded-sm p-2"
          />
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Privacy Policy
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
  );
}