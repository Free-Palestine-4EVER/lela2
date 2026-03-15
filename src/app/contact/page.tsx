"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFAF7]">
      {/* Hero */}
      <div className="bg-[#3D2B1F] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg"
          >
            We&apos;d love to hear from you
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-2xl font-bold text-[#3D2B1F] mb-6">Get in Touch</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Have a question about our products? Need help choosing the perfect wig? 
              Our team is here to help! Reach out through any of the channels below or 
              fill out the contact form.
            </p>

            <div className="space-y-6">
              {/* WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[#3D2B1F]">WhatsApp</h3>
                  <p className="text-gray-500 text-sm">Quick responses, usually within minutes</p>
                  <a
                    href="https://wa.me/38762XXXXXX"
                    className="text-[#C9A96E] hover:underline font-medium mt-1 inline-block"
                  >
                    +387 62 XXX XXX
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#C9A96E] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[#3D2B1F]">Email</h3>
                  <p className="text-gray-500 text-sm">We reply within 24 hours</p>
                  <a
                    href="mailto:info@eynna-hair.ba"
                    className="text-[#C9A96E] hover:underline font-medium mt-1 inline-block"
                  >
                    info@eynna-hair.ba
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#3D2B1F] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[#3D2B1F]">Location</h3>
                  <p className="text-gray-500 text-sm">Visit our showroom</p>
                  <p className="text-[#3D2B1F] mt-1">Sarajevo, Bosnia & Herzegovina</p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#f0e0d6] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#3D2B1F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[#3D2B1F]">Working Hours</h3>
                  <p className="text-gray-500 text-sm mt-1">Mon - Fri: 9:00 - 18:00</p>
                  <p className="text-gray-500 text-sm">Sat: 10:00 - 15:00</p>
                  <p className="text-gray-500 text-sm">Sun: Closed</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {submitted ? (
              <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                <div className="text-5xl mb-4">✉️</div>
                <h3 className="text-2xl font-bold text-[#3D2B1F] mb-2">Message Sent!</h3>
                <p className="text-gray-500">
                  Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-sm space-y-5">
                <div>
                  <label className="block text-sm font-medium text-[#3D2B1F] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C9A96E] transition-colors text-[#3D2B1F]"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#3D2B1F] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C9A96E] transition-colors text-[#3D2B1F]"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#3D2B1F] mb-1.5">
                    Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C9A96E] transition-colors text-[#3D2B1F]"
                  >
                    <option value="">Select a subject</option>
                    <option value="product">Product Question</option>
                    <option value="order">Order Inquiry</option>
                    <option value="return">Returns & Exchange</option>
                    <option value="custom">Custom Order</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#3D2B1F] mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C9A96E] transition-colors text-[#3D2B1F] resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#C9A96E] hover:bg-[#b8984f] text-white py-3 font-semibold tracking-wider transition-colors duration-300 rounded-lg"
                >
                  SEND MESSAGE
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Map placeholder */}
        <div className="mt-16 bg-[#3D2B1F] rounded-lg p-8 md:p-12 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Visit Us in Sarajevo</h3>
          <p className="text-white/60 mb-6">
            Book an appointment for a personalized consultation at our showroom
          </p>
          <a
            href="https://wa.me/38762XXXXXX"
            className="inline-block bg-[#C9A96E] hover:bg-[#b8984f] text-white px-8 py-3 font-semibold tracking-wider transition-colors duration-300 rounded-lg"
          >
            BOOK APPOINTMENT
          </a>
        </div>
      </div>
    </div>
  );
}
