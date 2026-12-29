import React from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../../assets/logo.png';
import { Share2, Globe, Shield, FileText, Phone, Mail, Award } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-on-background text-surface-container-lowest w-full pt-16 pb-12 mt-24 border-t border-outline-variant/20">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-outline-variant/20">
          {/* Brand & Mission */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img
                src={logoImg}
                alt="Jharkhand Innovation Portal Logo"
                className="h-12 w-12 object-contain rounded-lg bg-white p-1"
              />
              <div className="flex flex-col">
                <span className="font-headline text-xl font-bold text-white tracking-tight">
                  Jharkhand Innovation
                </span>
                <span className="text-xs uppercase tracking-widest text-secondary-container font-semibold">
                  Societal Portal
                </span>
              </div>
            </div>

            <p className="text-sm text-outline-variant leading-relaxed max-w-md">
              A state-wide initiative bridging grassroots rural challenges with premier universities, incubation cells, and government departments to build scalable, sustainable solutions for Jharkhand.
            </p>

            <div className="flex items-center gap-3 mt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/40 border border-primary text-xs text-on-primary-container font-medium">
                <Award className="w-3.5 h-3.5 text-inverse-primary" />
                <span>Gov-Tech Societal Mission</span>
              </div>
              <div className="text-xs text-outline-variant">
                ISO 9001:2015 Compliant
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-secondary-fixed">
              Explore Portal
            </h4>
            <Link to="/challenges" className="text-sm text-outline-variant hover:text-white transition-colors">
              Societal Challenges
            </Link>
            <Link to="/solutions" className="text-sm text-outline-variant hover:text-white transition-colors">
              Innovations Catalog
            </Link>
            <Link to="/submit-challenge" className="text-sm text-outline-variant hover:text-white transition-colors">
              Submit a Problem
            </Link>
            <Link to="/universities" className="text-sm text-outline-variant hover:text-white transition-colors">
              Partner Universities
            </Link>
            <Link to="/impact" className="text-sm text-outline-variant hover:text-white transition-colors">
              Statewide Impact
            </Link>
          </div>

          {/* Government Stakeholders */}
          <div className="flex flex-col gap-3">
            <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-secondary-fixed">
              State Stakeholders
            </h4>
            <a href="https://jharkhand.gov.in" target="_blank" rel="noreferrer" className="text-sm text-outline-variant hover:text-white transition-colors flex items-center gap-1">
              <span>Govt of Jharkhand</span>
              <Globe className="w-3 h-3" />
            </a>
            <a href="https://highereducation.jharkhand.gov.in" target="_blank" rel="noreferrer" className="text-sm text-outline-variant hover:text-white transition-colors flex items-center gap-1">
              <span>Dept of Higher Education</span>
              <Globe className="w-3 h-3" />
            </a>
            <a href="https://jslps.jharkhand.gov.in" target="_blank" rel="noreferrer" className="text-sm text-outline-variant hover:text-white transition-colors flex items-center gap-1">
              <span>JSLPS Livelihood Mission</span>
              <Globe className="w-3 h-3" />
            </a>
            <Link to="/about" className="text-sm text-outline-variant hover:text-white transition-colors">
              Jharkhand Innovation Council
            </Link>
            <Link to="/about" className="text-sm text-outline-variant hover:text-white transition-colors">
              Triple Helix Model
            </Link>
          </div>

          {/* Contact & Support */}
          <div className="flex flex-col gap-3">
            <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-secondary-fixed">
              Help & Support
            </h4>
            <div className="text-sm text-outline-variant flex items-center gap-2">
              <Phone className="w-4 h-4 text-secondary-container" />
              <span>1800-345-2024 (Toll-Free)</span>
            </div>
            <div className="text-sm text-outline-variant flex items-center gap-2">
              <Mail className="w-4 h-4 text-secondary-container" />
              <span>support.innovation@jharkhand.in</span>
            </div>
            <div className="text-xs text-outline-variant/80 mt-2 leading-relaxed">
              State Innovation Directorate, Project Bhawan, Dhurwa, Ranchi - 834004
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-outline-variant">
          <p>
            © 2024 Government of Jharkhand. All rights reserved. Built for Societal Innovation.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              RTI & Disclosures
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
