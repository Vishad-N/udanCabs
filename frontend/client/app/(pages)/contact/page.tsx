"use client";

import React from 'react';
import { useContactSettings } from '@/lib/contact';
import { trackContactOpened } from '@/lib/analytics';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function ContactPage() {
  const contact = useContactSettings();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Name: ${data.get('firstName')} ${data.get('lastName')}\nReply to: ${data.get('reply')}\n\n${data.get('message')}`;
    if (contact.whatsapp) {
      trackContactOpened('whatsapp');
      window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer');
    } else if (contact.email) {
      trackContactOpened('email');
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(body)}`;
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 bg-background text-foreground">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-extrabold">
            Get in <span className="text-primary">Touch</span>
          </h1>
          <p className="text-muted-foreground">
            Have questions about our services or need help planning your trip? We're here to assist you 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Details */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold border-b border-border/60 pb-4">Contact Information</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 shrink-0 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Phone Number</h3>
                  {contact.phone && (
                    <a href={`tel:+${contact.phone}`} className="block text-muted-foreground mt-1 hover:text-primary">+{contact.phone}</a>
                  )}
                  {contact.whatsapp && (
                    <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-primary">+{contact.whatsapp} (WhatsApp)</a>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 shrink-0 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Email Address</h3>
                  <p className="text-muted-foreground mt-1"><a href={`mailto:${contact.email}`} className="hover:text-primary break-all">{contact.email}</a></p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 shrink-0 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Office Address</h3>
                  <p className="text-muted-foreground mt-1 leading-relaxed max-w-xs">
                    {contact.address || '123 Mahakal Road, near Jyotirlinga, Ujjain, Madhya Pradesh 456001'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 shrink-0 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Operating Hours</h3>
                  <p className="text-muted-foreground mt-1">{contact.operatingHours || '24/7 (Always Open)'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card border border-border shadow-xl rounded-3xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-muted-foreground">First Name</label>
                  <input type="text" className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" name="firstName" placeholder="John" required />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-muted-foreground">Last Name</label>
                  <input type="text" className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" name="lastName" placeholder="Doe" required />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-muted-foreground">Email or Phone</label>
                <input type="text" className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" name="reply" placeholder="john@example.com / +91..." required />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-muted-foreground">Message</label>
                <textarea rows={4} className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" name="message" placeholder="How can we help you?" required></textarea>
              </div>

              <button type="submit" disabled={!contact.whatsapp && !contact.email} className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold py-4 rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 mt-2 disabled:opacity-50 disabled:cursor-not-allowed">
                <span>{contact.whatsapp ? 'Send on WhatsApp' : 'Send by Email'}</span>
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
