import React, { useState } from 'react';
import { PARTNER_UNIVERSITIES } from '../../data/universities';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { useToast } from '../../context/ToastContext';
import { School, MapPin, Award, Users, BookOpen, Send } from 'lucide-react';

export default function UniversitiesPage() {
  const { showToast } = useToast();
  const [selectedUniv, setSelectedUniv] = useState(null);
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [partnerForm, setPartnerForm] = useState({ name: '', email: '', message: '' });

  const handlePartnerSubmit = (e) => {
    e.preventDefault();
    setPartnerModalOpen(false);
    showToast(`Collaboration inquiry sent to ${selectedUniv?.name}!`, 'success');
    setPartnerForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="py-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed/50 border border-secondary-fixed text-secondary text-xs font-semibold">
          <School className="w-3.5 h-3.5" />
          <span>Academic & Research Incubator Network</span>
        </div>
        <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
          Partner Universities & Research Labs
        </h1>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          Over 45 accredited institutions across Jharkhand actively review societal challenges, run field experiments, and mentor student innovators.
        </p>
      </div>

      {/* Grid of Universities */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PARTNER_UNIVERSITIES.map((univ) => (
          <div
            key={univ.id}
            className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:shadow-hover hover:-translate-y-1 transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-bold text-secondary bg-secondary-fixed/60 px-2.5 py-0.5 rounded-full border border-secondary-fixed">
                  {univ.type}
                </span>
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  Est. {univ.established}
                </span>
              </div>

              <h3 className="font-headline text-lg font-bold text-on-surface mb-1 leading-snug">
                {univ.name}
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-on-surface-variant mb-4 font-medium">
                <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{univ.location}</span>
              </div>

              {/* Incubation Center */}
              <div className="mb-4 p-3 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs">
                <span className="font-bold text-primary block mb-0.5">Incubation Cell:</span>
                <span className="text-on-surface-variant font-medium">{univ.incubationCenter}</span>
              </div>

              {/* Focus Areas Chips */}
              <div className="mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant block mb-1.5">
                  Core Innovation Domains:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {univ.focusAreas.map((f, i) => (
                    <span
                      key={i}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-surface-container text-on-surface font-medium border border-outline-variant/30"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Metrics & Action */}
            <div className="pt-4 border-t border-outline-variant/30 mt-4 flex items-center justify-between">
              <div className="flex items-center gap-3 text-xs text-on-surface-variant">
                <span className="font-bold text-primary">{univ.activeInnovations} Innovations</span>
                <span>•</span>
                <span>{univ.facultyMentors} Mentors</span>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedUniv(univ);
                  setPartnerModalOpen(true);
                }}
              >
                Inquire
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Collaboration Inquiry Modal */}
      <Modal
        isOpen={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
        title={`Connect with ${selectedUniv?.name}`}
      >
        <form onSubmit={handlePartnerSubmit} className="space-y-4">
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Submit a partnership inquiry to collaborate on community field trials, research mentorship, or student internship placements.
          </p>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
              Your Full Name
            </label>
            <input
              type="text"
              required
              value={partnerForm.name}
              onChange={(e) => setPartnerForm({ ...partnerForm, name: e.target.value })}
              className="w-full text-xs p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
              placeholder="e.g. Dr. Ramesh Kumar"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
              Official Email Address
            </label>
            <input
              type="email"
              required
              value={partnerForm.email}
              onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })}
              className="w-full text-xs p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
              placeholder="name@organization.in"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
              Inquiry / Collaboration Scope
            </label>
            <textarea
              required
              rows={3}
              value={partnerForm.message}
              onChange={(e) => setPartnerForm({ ...partnerForm, message: e.target.value })}
              className="w-full text-xs p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
              placeholder="Describe your research question or proposed pilot location..."
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" size="sm" onClick={() => setPartnerModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" iconRight={Send}>
              Send Inquiry
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
