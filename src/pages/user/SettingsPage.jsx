import React, { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Button from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import { Settings, Bell, Globe, Shield, Key, RotateCcw } from 'lucide-react';

export default function SettingsPage() {
  const { showToast } = useToast();

  const [settings, setSettings] = useState({
    emailAlerts: true,
    smsAlerts: true,
    aiMatchAlerts: true,
    language: 'English',
    privacyPublic: true
  });

  const handleToggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
    showToast('Preference updated', 'info');
  };

  const handleResetData = () => {
    localStorage.clear();
    showToast('Local demo storage cleared. Reloading page...', 'info');
    setTimeout(() => {
      window.location.reload();
    }, 800);
  };

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <Sidebar />

        <div className="flex-1 w-full space-y-6">
          <div>
            <h1 className="font-headline text-2xl font-bold text-primary">
              Account & Portal Settings
            </h1>
            <p className="text-xs text-on-surface-variant">
              Configure notifications, language, security, and demo data options.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-outline-variant/30 space-y-8">
            {/* Notification Settings */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Bell className="w-4 h-4 text-primary" />
                <h3 className="font-headline text-sm font-bold text-on-surface uppercase tracking-wider">
                  Notification Preferences
                </h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low border border-outline-variant/30">
                  <div>
                    <div className="text-xs font-bold text-on-surface">SMS Triage Notifications</div>
                    <div className="text-[11px] text-on-surface-variant">
                      Receive real-time text alerts when an official or researcher reviews your challenge.
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.smsAlerts}
                    onChange={() => handleToggle('smsAlerts')}
                    className="h-4 w-4 rounded text-primary focus:ring-primary"
                  />
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low border border-outline-variant/30">
                  <div>
                    <div className="text-xs font-bold text-on-surface">AI Matching Notifications</div>
                    <div className="text-[11px] text-on-surface-variant">
                      Alerts when university incubation labs match with your submitted domain.
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.aiMatchAlerts}
                    onChange={() => handleToggle('aiMatchAlerts')}
                    className="h-4 w-4 rounded text-primary focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* Language Preference */}
            <div className="pt-6 border-t border-outline-variant/30">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-4 h-4 text-secondary" />
                <h3 className="font-headline text-sm font-bold text-on-surface uppercase tracking-wider">
                  Portal Interface Language
                </h3>
              </div>

              <div className="flex gap-3">
                {['English', 'Hindi (हिंदी)', 'Santhali (संथाली)'].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => {
                      setSettings({ ...settings, language: lang });
                      showToast(`Interface language set to ${lang}`, 'success');
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      settings.language === lang
                        ? 'bg-secondary text-white border-secondary shadow-sm font-bold'
                        : 'bg-surface-container-low text-on-surface border-outline-variant/30 hover:bg-surface-container'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset Demo Data */}
            <div className="pt-6 border-t border-outline-variant/30">
              <div className="flex items-center gap-2 mb-2">
                <RotateCcw className="w-4 h-4 text-error" />
                <h3 className="font-headline text-sm font-bold text-error uppercase tracking-wider">
                  Developer & Demo Storage
                </h3>
              </div>
              <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">
                Reset local state back to initial mock datasets (clears any challenges, solutions, or comments created during testing).
              </p>
              <Button variant="danger" size="sm" onClick={handleResetData} icon={RotateCcw}>
                Reset Local Demo Data
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
