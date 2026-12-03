import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import BentoCard from '../components/ui/BentoCard';
import SectionHeader from '../components/ui/SectionHeader';
import StatusBadge from '../components/ui/StatusBadge';
import CopyPill from '../components/ui/CopyPill';

export default function DocsPage() {
  const [activeTab, setActiveTab] = useState('guide'); // 'guide' | 'security' | 'plans'
  const [linuxFormat, setLinuxFormat] = useState('appimage'); // 'appimage' | 'deb' | 'rpm'
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#linux-install') {
      setActiveTab('guide');
      const timer = setTimeout(() => {
        const el = document.getElementById('linux-install');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  return (
    <div className="flex flex-col gap-8 py-4 max-w-5xl mx-auto w-full">
      {/* 1. Page Header & Tab Switcher */}
      <BentoCard hover={false} brackets={true} className="p-5 sm:p-8 md:p-10 flex flex-col items-center text-center gap-6 border-[#1e2e4a] bg-[#0c1322]">
        <SectionHeader
          tag="HELP &amp; PROTOCOL OVERVIEW"
          title="How Vexta Works"
          description="A simple, straightforward guide to keeping your conversations private, understanding current capabilities, and exploring our upcoming roadmap."
        />

        {/* 3-Tab Switcher: User Guide | Security & Tech | Future Plans */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-2 p-1.5 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] max-w-lg w-full mt-2 select-none">
          <button
            onClick={() => setActiveTab('guide')}
            className={"w-full py-2.5 sm:py-2 px-3 rounded-[2px] font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer " + (
              activeTab === 'guide'
                ? 'bg-[#081a10] text-[#39ff14] border border-[#1b3d22] shadow-[0_0_12px_rgba(57,255,20,0.25)] font-semibold'
                : 'text-[#94a3b8] hover:text-[#f8fafc] border border-transparent'
            )}
          >
            <i className="fa-solid fa-user-check text-xs"></i>
            <span>User Guide</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={"w-full py-2.5 sm:py-2 px-3 rounded-[2px] font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer " + (
              activeTab === 'security'
                ? 'bg-[#081a10] text-[#39ff14] border border-[#1b3d22] shadow-[0_0_12px_rgba(57,255,20,0.25)] font-semibold'
                : 'text-[#94a3b8] hover:text-[#f8fafc] border border-transparent'
            )}
          >
            <i className="fa-solid fa-shield-halved text-xs"></i>
            <span>Security &amp; Tech</span>
          </button>

          <button
            onClick={() => setActiveTab('plans')}
            className={"w-full py-2.5 sm:py-2 px-3 rounded-[2px] font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer " + (
              activeTab === 'plans'
                ? 'bg-[#081a10] text-[#39ff14] border border-[#1b3d22] shadow-[0_0_12px_rgba(57,255,20,0.25)] font-semibold'
                : 'text-[#94a3b8] hover:text-[#f8fafc] border border-transparent'
            )}
          >
            <i className="fa-solid fa-compass-drafting text-xs"></i>
            <span>Future Plans</span>
          </button>
        </div>
      </BentoCard>

      {/* 2. Main Content Tabs */}
      <div className="w-full flex flex-col gap-8">
        
        {/* =============================================================== */}
        {/* TAB 1: EVERYDAY USER GUIDE                                       */}
        {/* =============================================================== */}
        {activeTab === 'guide' && (
          <BentoCard hover={false} brackets={true} className="p-5 sm:p-7 md:p-12 flex flex-col gap-7 sm:gap-10 shadow-2xl leading-relaxed text-[#f8fafc] font-sans border-[#1e2e4a] bg-[#0c1322]">
            
            {/* Quick Overview */}
            <div className="flex flex-col gap-4 border-b border-[#1e2e4a] pb-6 sm:pb-8">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <StatusBadge label="QUICK START MANUAL" variant="green" />
                <span className="text-xs font-mono text-[#94a3b8]">// SIMPLE SETUP IN UNDER 2 MINUTES</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#f8fafc] uppercase tracking-tight flex items-center gap-3 font-sans">
                <i className="fa-solid fa-rocket text-[#39ff14]"></i> Getting Started
              </h2>
              <p className="text-sm md:text-base text-[#94a3b8] leading-relaxed">
                Vexta gives you private, sovereign messaging without configuration headaches. You never need a phone number, an email address, or an SMS verification code. Everything is managed directly on your own device.
              </p>
            </div>

            {/* Step 1: Download & Install */}
            <div className="flex flex-col gap-4 bg-[#08101d] p-4 sm:p-6 md:p-8 rounded-[2px] border border-[#1e2e4a]">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-[2px] bg-[#081a10] border border-[#1b3d22] text-[#39ff14] font-mono font-bold flex items-center justify-center text-xs shrink-0">
                  01
                </div>
                <h3 className="text-sm md:text-base font-semibold text-[#f8fafc] uppercase tracking-wider font-mono">
                  Download the Native Client
                </h3>
              </div>
              <p className="text-xs md:text-sm text-[#94a3b8]">
                Vexta runs as a lightweight native application (~10MB) that opens instantly and consumes very little memory:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-1">
                <div className="p-3.5 bg-[#0c1322] border border-[#1e2e4a] rounded-[2px] flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-[#f8fafc] font-semibold text-xs">
                    <i className="fa-brands fa-windows text-[#4ade80]"></i> Windows
                  </div>
                  <span className="text-[11px] text-[#94a3b8]">Setup Installer (.exe), Portable (.exe), or MSI</span>
                </div>

                <div className="p-3.5 bg-[#0c1322] border border-[#1e2e4a] rounded-[2px] flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-[#f8fafc] font-semibold text-xs">
                    <i className="fa-brands fa-linux text-[#4ade80]"></i> Linux
                  </div>
                  <span className="text-[11px] text-[#94a3b8]">AppImage (Universal), Debian (.deb), or Fedora/RHEL (.rpm)</span>
                </div>

                <div className="p-3.5 bg-[#0c1322] border border-[#1e2e4a] rounded-[2px] flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-[#f8fafc] font-semibold text-xs">
                    <i className="fa-brands fa-android text-[#4ade80]"></i> Android
                  </div>
                  <span className="text-[11px] text-[#94a3b8]">Direct Sideload APK Package</span>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  to="/downloads"
                  className="btn-cyber-primary text-xs py-2 px-4 inline-flex items-center gap-2 no-underline"
                >
                  <i className="fa-solid fa-download text-xs text-[#39ff14]"></i>
                  <span>[ GET DOWNLOADS ]</span>
                </Link>
                <a
                  href="#linux-install"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('linux-install')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="text-xs font-mono text-[#4ade80] hover:text-[#39ff14] underline underline-offset-4"
                >
                  Linux installation guide &darr;
                </a>
              </div>
            </div>

            {/* Installing on Linux */}
            <div id="linux-install" className="flex flex-col gap-4 bg-[#08101d] p-4 sm:p-6 md:p-8 rounded-[2px] border border-[#1e2e4a] scroll-mt-24">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-[2px] bg-[#081a10] border border-[#1b3d22] text-[#39ff14] flex items-center justify-center text-sm shrink-0">
                    <i className="fa-brands fa-linux"></i>
                  </div>
                  <h3 className="text-sm md:text-base font-semibold text-[#f8fafc] uppercase tracking-wider font-mono">
                    Installing on Linux
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-[#4ade80] bg-[#081a10] px-2.5 py-1 rounded-[2px] border border-[#1b3d22]">
                  x86_64 // AppImage &bull; .deb &bull; .rpm
                </span>
              </div>

              <p className="text-xs md:text-sm text-[#94a3b8]">
                Choose your preferred Linux package format from the <Link to="/downloads" className="text-[#4ade80] hover:text-[#39ff14] underline underline-offset-4">Downloads page</Link>:
              </p>

              {/* Format Switcher */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1 bg-[#0c1322] border border-[#1e2e4a] rounded-[2px] select-none">
                {[
                  { id: 'appimage', label: 'AppImage (Universal)' },
                  { id: 'deb', label: 'Debian / Ubuntu (.deb)' },
                  { id: 'rpm', label: 'Fedora / RHEL (.rpm)' },
                ].map((fmt) => (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => setLinuxFormat(fmt.id)}
                    className={`py-2 px-3 rounded-[2px] font-mono text-xs transition-all cursor-pointer ${
                      linuxFormat === fmt.id
                        ? 'bg-[#081a10] text-[#39ff14] border border-[#1b3d22] font-semibold'
                        : 'text-[#94a3b8] hover:text-[#f8fafc] border border-transparent'
                    }`}
                  >
                    {fmt.label}
                  </button>
                ))}
              </div>

              {linuxFormat === 'appimage' && (
                <div className="flex flex-col gap-3 p-4 bg-[#0c1322] border border-[#1e2e4a] rounded-[2px]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong className="text-xs sm:text-sm text-[#f8fafc] font-mono">
                      1. Make executable and launch (Recommended)
                    </strong>
                    <StatusBadge label="SUPPORTS IN-APP UPDATES" variant="green" />
                  </div>
                  <p className="text-xs text-[#94a3b8] leading-relaxed">
                    Works across Ubuntu, Fedora, Arch, Debian, and most modern x86_64 distributions without root permissions, and supports verified in-app updates.
                  </p>
                  <CopyPill
                    label="Terminal"
                    text="chmod +x Vexta_*.appimage && ./Vexta_*.appimage"
                    truncate={false}
                  />
                  <div className="p-3 bg-[#08101d] border-l-2 border-[#22c55e] rounded-[2px] text-xs text-[#94a3b8] flex flex-col gap-2">
                    <span>
                      <strong className="text-[#f8fafc] font-mono">// FUSE 2 NOTE:</strong> Newer distributions (Ubuntu 24.04+, Debian 13+, Kali) do not ship FUSE 2 by default. Install <code className="text-[#4ade80] font-mono">libfuse2t64</code> (or <code className="text-[#4ade80] font-mono">libfuse2</code>), or run directly without FUSE:
                    </span>
                    <CopyPill
                      label="Run without FUSE"
                      text="./Vexta_*.appimage --appimage-extract-and-run"
                      truncate={false}
                    />
                  </div>
                </div>
              )}

              {linuxFormat === 'deb' && (
                <div className="flex flex-col gap-3 p-4 bg-[#0c1322] border border-[#1e2e4a] rounded-[2px]">
                  <strong className="text-xs sm:text-sm text-[#f8fafc] font-mono">
                    Debian, Ubuntu, Linux Mint, Pop!_OS, Kali
                  </strong>
                  <p className="text-xs text-[#94a3b8] leading-relaxed">
                    Installing via <code className="text-[#4ade80] font-mono">apt</code> automatically resolves required GTK and WebKitGTK runtime dependencies and registers Vexta in your desktop application menu.
                  </p>
                  <CopyPill
                    label="Install .deb"
                    text="sudo apt install ./Vexta_*_amd64_Build*.deb"
                    truncate={false}
                  />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#94a3b8] pt-1">
                    <span>Launch from your app menu or run <code className="text-[#4ade80] font-mono">vexta</code>.</span>
                    <span>Uninstall anytime: <code className="text-[#4ade80] font-mono">sudo apt remove vexta</code></span>
                  </div>
                </div>
              )}

              {linuxFormat === 'rpm' && (
                <div className="flex flex-col gap-3 p-4 bg-[#0c1322] border border-[#1e2e4a] rounded-[2px]">
                  <strong className="text-xs sm:text-sm text-[#f8fafc] font-mono">
                    Fedora, RHEL, Rocky, AlmaLinux &amp; openSUSE
                  </strong>
                  <p className="text-xs text-[#94a3b8] leading-relaxed">
                    Install with your distribution&apos;s package manager so WebKitGTK and system tray libraries are resolved automatically. Launch from your application menu or run <code className="text-[#4ade80] font-mono">vexta</code>.
                  </p>
                  <CopyPill
                    label="Fedora / RHEL"
                    text="sudo dnf install ./Vexta-*.x86_64_Build*.rpm"
                    truncate={false}
                  />
                  <CopyPill
                    label="openSUSE"
                    text="sudo zypper install ./Vexta-*.x86_64_Build*.rpm"
                    truncate={false}
                  />
                </div>
              )}

              {/* Optional SHA-256 verification */}
              <div className="flex flex-col gap-2 pt-2 border-t border-[#1e2e4a]">
                <span className="text-xs font-mono text-[#94a3b8]">
                  // OPTIONAL: Verify download integrity before running, then compare with the SHA-256 verifier on the <Link to="/downloads" className="text-[#4ade80] hover:text-[#39ff14] underline underline-offset-4">Downloads page</Link>:
                </span>
                <CopyPill
                  label="Verify SHA-256"
                  text="sha256sum Vexta_*"
                  truncate={false}
                />
              </div>
            </div>

            {/* Step 2: Choose Username & Passcode */}
            <div className="flex flex-col gap-4 bg-[#08101d] p-4 sm:p-6 md:p-8 rounded-[2px] border border-[#1e2e4a]">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-[2px] bg-[#081a10] border border-[#1b3d22] text-[#39ff14] font-mono font-bold flex items-center justify-center text-xs shrink-0">
                  02
                </div>
                <h3 className="text-sm md:text-base font-semibold text-[#f8fafc] uppercase tracking-wider font-mono">
                  Pick a Username &amp; Master Passcode
                </h3>
              </div>
              <p className="text-xs md:text-sm text-[#94a3b8]">
                When launching Vexta, simply choose a display name and a private master passcode:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs md:text-sm">
                <div className="p-3.5 bg-[#0c1322] border border-[#1e2e4a] rounded-[2px] flex items-start gap-3">
                  <i className="fa-solid fa-id-card text-[#39ff14] mt-1 text-sm"></i>
                  <div>
                    <strong className="text-[#f8fafc] block mb-0.5">Cryptographic Identity</strong>
                    <span className="text-[#94a3b8] text-xs">Your device generates a mathematical signing keypair. This keypair acts as your digital identity without any central user registry.</span>
                  </div>
                </div>
                <div className="p-3.5 bg-[#0c1322] border border-[#1e2e4a] rounded-[2px] flex items-start gap-3">
                  <i className="fa-solid fa-vault text-[#39ff14] mt-1 text-sm"></i>
                  <div>
                    <strong className="text-[#f8fafc] block mb-0.5">Local Device Vault</strong>
                    <span className="text-[#94a3b8] text-xs">Your master passcode encrypts all chat records and keys locally on your physical storage. Servers never receive your passcode.</span>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-[#081a10] border-l-2 border-[#22c55e] rounded-[2px] text-xs text-[#94a3b8]">
                <strong className="text-[#f8fafc] font-mono">// IMPORTANT NOTE:</strong> Because there are no backdoors or password-reset emails, save your 32-character recovery code and remember your passcode.
              </div>
            </div>

            {/* Feature Section: Current Live Capabilities */}
            <div className="flex flex-col gap-4 border-b border-[#1e2e4a] pb-6 pt-2">
              <StatusBadge label="CURRENT FEATURES" variant="green" />
              <h2 className="text-2xl md:text-3xl font-bold text-[#f8fafc] uppercase tracking-tight flex items-center gap-3 font-sans">
                <i className="fa-solid fa-cubes text-[#39ff14]"></i> What You Can Do in Vexta Today
              </h2>
              <p className="text-sm md:text-base text-[#94a3b8]">
                Features currently live and active in the official client release:
              </p>
            </div>

            {/* Real Feature Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Feature 1: Adding Friends */}
              <div className="p-5 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] flex flex-col gap-2.5">
                <div className="flex items-center gap-2.5 text-[#39ff14] font-mono text-xs font-semibold uppercase">
                  <i className="fa-solid fa-user-plus text-sm"></i>
                  <span>Connecting with Friends</span>
                </div>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Every user has a public invitation code and QR code. Share your code with someone or paste theirs into your search bar to open an encrypted chat immediately.
                </p>
              </div>

              {/* Feature 2: Multi-Device Pairing */}
              <div className="p-5 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] flex flex-col gap-2.5">
                <div className="flex items-center gap-2.5 text-[#39ff14] font-mono text-xs font-semibold uppercase">
                  <i className="fa-solid fa-laptop-mobile text-sm"></i>
                  <span>Multi-Device Sync (8-Digit PIN)</span>
                </div>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Use Vexta on your laptop and phone simultaneously. Pair secondary devices using a secure 8-digit verification PIN, with instant one-click remote device revocation.
                </p>
              </div>

              {/* Feature 3: Offline Outbox & Delivery Receipts */}
              <div className="p-5 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] flex flex-col gap-2.5">
                <div className="flex items-center gap-2.5 text-[#39ff14] font-mono text-xs font-semibold uppercase">
                  <i className="fa-solid fa-check-double text-sm"></i>
                  <span>Offline Outbox &amp; Delivery Receipts</span>
                </div>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Type messages even while offline or reconnecting. Vexta queues them locally and delivers them with <span className="font-mono text-[#39ff14]">✓</span> Sent and <span className="font-mono text-[#39ff14]">✓✓</span> Delivered checkmarks when connection is restored.
                </p>
              </div>

              {/* Feature 4: Disappearing Messages */}
              <div className="p-5 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] flex flex-col gap-2.5">
                <div className="flex items-center gap-2.5 text-[#39ff14] font-mono text-xs font-semibold uppercase">
                  <i className="fa-solid fa-stopwatch text-sm"></i>
                  <span>Disappearing Messages</span>
                </div>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Set self-destruct timers on confidential conversations. Messages automatically vanish from both local devices once the expiration time has elapsed.
                </p>
              </div>

              {/* Feature 5: Encrypted Local Backups */}
              <div className="p-5 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] flex flex-col gap-2.5">
                <div className="flex items-center gap-2.5 text-[#39ff14] font-mono text-xs font-semibold uppercase">
                  <i className="fa-solid fa-file-shield text-sm"></i>
                  <span>Encrypted Vault Backups (.vxvault)</span>
                </div>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Export an encrypted <code className="text-[#4ade80] font-mono">.vxvault</code> backup file whenever you want to transfer your chats to a new computer, locked by your master password.
                </p>
              </div>

              {/* Feature 6: Instant Lock & Memory Sanitization */}
              <div className="p-5 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] flex flex-col gap-2.5">
                <div className="flex items-center gap-2.5 text-[#39ff14] font-mono text-xs font-semibold uppercase">
                  <i className="fa-solid fa-lock text-sm"></i>
                  <span>Instant Lock &amp; RAM Sanitization</span>
                </div>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Press <kbd className="px-1.5 py-0.5 bg-[#0c1322] border border-[#1e2e4a] rounded text-[#4ade80] font-mono text-[10px]">Ctrl+Shift+L</kbd> to lock your vault immediately. Vexta instantly wipes active encryption keys and passcodes from system RAM memory.
                </p>
              </div>

            </div>

            {/* Quick Safety Practices */}
            <div className="flex flex-col gap-4 border-t border-[#1e2e4a] pt-6">
              <StatusBadge label="SECURITY HYGIENE" variant="green" />
              <h2 className="text-xl md:text-2xl font-bold text-[#f8fafc] uppercase tracking-tight font-sans">
                Simple Tips to Stay Safe
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] flex items-start gap-3">
                  <div className="w-8 h-8 rounded-[2px] bg-[#081a10] border border-[#1b3d22] flex items-center justify-center text-[#39ff14] shrink-0 mt-0.5">
                    <i className="fa-solid fa-fingerprint text-xs"></i>
                  </div>
                  <div>
                    <strong className="text-[#f8fafc] text-sm">Compare Security Fingerprints</strong>
                    <p className="text-xs text-[#94a3b8] mt-1">
                      Click your friend's profile to view their safety fingerprint code. Compare it with them in person or over another channel to be 100% sure nobody can ever impersonate them.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] flex items-start gap-3">
                  <div className="w-8 h-8 rounded-[2px] bg-[#081a10] border border-[#1b3d22] flex items-center justify-center text-[#39ff14] shrink-0 mt-0.5">
                    <i className="fa-solid fa-shield-halved text-xs"></i>
                  </div>
                  <div>
                    <strong className="text-[#f8fafc] text-sm">Keep Master Passcode Safe</strong>
                    <p className="text-xs text-[#94a3b8] mt-1">
                      Because Vexta maintains zero backdoors, write down your passcode offline or use a trusted password manager.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </BentoCard>
        )}

        {/* =============================================================== */}
        {/* TAB 2: TECHNICAL & SECURITY SPECIFICATION                        */}
        {/* =============================================================== */}
        {activeTab === 'security' && (
          <BentoCard hover={false} brackets={true} className="p-5 sm:p-7 md:p-12 flex flex-col gap-7 sm:gap-10 shadow-2xl leading-relaxed text-[#f8fafc] font-sans border-[#1e2e4a] bg-[#0c1322]">
            
            {/* Overview */}
            <div className="flex flex-col gap-4 border-b border-[#1e2e4a] pb-6 sm:pb-8">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <StatusBadge label="TECHNICAL SPECIFICATION" variant="green" />
                <span className="text-xs font-mono text-[#94a3b8]">// ZERO-KNOWLEDGE CRYPTOGRAPHIC SUITE</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#f8fafc] uppercase tracking-tight flex items-center gap-3 font-sans">
                <i className="fa-solid fa-microchip text-[#39ff14]"></i> Under the Hood
              </h2>
              <p className="text-sm md:text-base text-[#94a3b8] leading-relaxed">
                Vexta combines audited modern cryptographic primitives with a native Tauri v2 Rust layer for high performance, memory safety, and complete data sovereignty.
              </p>
            </div>

            {/* Spec 1: Identity & Key Agreement */}
            <div className="flex flex-col gap-4 bg-[#08101d] p-4 sm:p-6 md:p-8 rounded-[2px] border border-[#1e2e4a]">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-sm md:text-base font-semibold text-[#f8fafc] uppercase tracking-wider font-mono flex items-center gap-2">
                  <i className="fa-solid fa-key text-[#39ff14]"></i> Identity &amp; Key Agreement
                </h3>
                <span className="text-[11px] sm:text-xs font-mono bg-[#081a10] text-[#39ff14] px-2.5 py-1 rounded-[2px] border border-[#1b3d22] max-w-full break-words">
                  Ed25519 + X25519 + ML-KEM-768
                </span>
              </div>
              <p className="text-xs md:text-sm text-[#94a3b8]">
                How Vexta manages your identity and keeps messages secure:
              </p>
              <ul className="list-disc list-inside text-xs md:text-sm text-[#cbd5e1] space-y-2">
                <li><strong className="text-[#f8fafc]">Ed25519 Signatures (RFC 8032):</strong> Used for device identity and authenticating direct message frames to eliminate sender impersonation.</li>
                <li><strong className="text-[#f8fafc]">Post-Quantum Hybrid Key Agreement (X25519 + ML-KEM-768 / FIPS 203):</strong> Each message combines ephemeral X25519 ECDH and ML-KEM-768 encapsulation via HKDF-SHA256, protecting against both classical and quantum harvest-now-decrypt-later attacks.</li>
                <li><strong className="text-[#f8fafc]">AES-256-GCM Authenticated Encryption:</strong> Every message envelope is sealed with AES-256-GCM using unique 96-bit nonces, ensuring both confidentiality and tamper protection.</li>
              </ul>
            </div>

            {/* Spec 2: Local Bedrock SQLite Storage */}
            <div className="flex flex-col gap-4 bg-[#08101d] p-4 sm:p-6 md:p-8 rounded-[2px] border border-[#1e2e4a]">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-sm md:text-base font-semibold text-[#f8fafc] uppercase tracking-wider font-mono flex items-center gap-2">
                  <i className="fa-solid fa-database text-[#39ff14]"></i> Bedrock Local Storage Engine
                </h3>
                <span className="text-[11px] sm:text-xs font-mono bg-[#081a10] text-[#39ff14] px-2.5 py-1 rounded-[2px] border border-[#1b3d22] max-w-full break-words">
                  Encrypted SQLite (sqlite3mc) + IndexedDB
                </span>
              </div>
              <p className="text-xs md:text-sm text-[#94a3b8]">
                Where your data lives and how it is secured:
              </p>
              <ul className="list-disc list-inside text-xs md:text-sm text-[#cbd5e1] space-y-2">
                <li><strong className="text-[#f8fafc]">Encrypted Local-First Database:</strong> Chats, contact rosters, and metadata live inside an encrypted native SQLite database (<code className="text-[#4ade80] font-mono break-words">account_&lt;user&gt;.db</code>) powered by <code className="text-[#4ade80] font-mono break-words">sqlite3mc</code> (ChaCha20-Poly1305) with <code className="text-[#4ade80] font-mono break-words">secure_delete = ON</code>.</li>
                <li><strong className="text-[#f8fafc]">Argon2id Key Derivation (RFC 9106):</strong> Your master passcode derives separate vault and database keys using memory-hard Argon2id (64MB RAM parameters) and HKDF-SHA256, protecting against brute-force and GPU dictionary attacks.</li>
                <li><strong className="text-[#f8fafc]">Defense-in-Depth Field Sealing:</strong> Sensitive vault records are additionally encrypted per-field with AES-256-GCM and row-bound AAD before writing to storage.</li>
              </ul>
            </div>

            {/* Spec 3: Relay Protocol & Blind Routing */}
            <div className="flex flex-col gap-4 bg-[#08101d] p-4 sm:p-6 md:p-8 rounded-[2px] border border-[#1e2e4a]">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-sm md:text-base font-semibold text-[#f8fafc] uppercase tracking-wider font-mono flex items-center gap-2">
                  <i className="fa-solid fa-route text-[#39ff14]"></i> Blind RAM Relay &amp; Network Defense
                </h3>
                <span className="text-[11px] sm:text-xs font-mono bg-[#081a10] text-[#39ff14] px-2.5 py-1 rounded-[2px] border border-[#1b3d22] max-w-full break-words">
                  WebSockets + TOFU Pinning
                </span>
              </div>
              <p className="text-xs md:text-sm text-[#94a3b8]">
                How the Vexta relay server delivers messages without knowing what is inside:
              </p>
              <CopyPill label="Default WebSocket Relay Gateway" text="wss://vexta-api.orientis.digital/ws/chat/" />
              <ul className="list-disc list-inside text-xs md:text-sm text-[#cbd5e1] space-y-2 mt-2">
                <li><strong className="text-[#f8fafc]">Blind RAM Routing &amp; Per-Device Offline Queue:</strong> Online messages are routed in volatile RAM using blind target hashes. For offline devices, sealed envelopes are temporarily queued per device in SQLite with TTL/cap limits and deleted immediately once drained.</li>
                <li><strong className="text-[#f8fafc]">Trust-On-First-Use (TOFU) Pinning:</strong> The client verifies the bridge server's Ed25519 signature to protect against man-in-the-middle attacks.</li>
                <li><strong className="text-[#f8fafc]">Anti-Replay Ledger:</strong> Inbound messages carry signed identifiers claimed in a local ledger to prevent replay attacks by malicious network relays.</li>
              </ul>
            </div>

            {/* Spec 4: Tauri v2 Framework */}
            <div className="flex flex-col gap-4 bg-[#08101d] p-4 sm:p-6 md:p-8 rounded-[2px] border border-[#1e2e4a]">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-sm md:text-base font-semibold text-[#f8fafc] uppercase tracking-wider font-mono flex items-center gap-2">
                  <i className="fa-brands fa-rust text-[#39ff14]"></i> Native Tauri v2 Rust Architecture
                </h3>
                <span className="text-[11px] sm:text-xs font-mono bg-[#081a10] text-[#39ff14] px-2.5 py-1 rounded-[2px] border border-[#1b3d22] max-w-full break-words">
                  Rust 2021 + React 19
                </span>
              </div>
              <p className="text-xs md:text-sm text-[#94a3b8]">
                Unlike heavy Electron-based messaging apps that consume hundreds of megabytes of RAM:
              </p>
              <ul className="list-disc list-inside text-xs md:text-sm text-[#cbd5e1] space-y-1.5">
                <li>Binary footprint is approximately <strong className="text-[#f8fafc]">~10MB</strong> with fast launch times.</li>
                <li>Uses only <strong className="text-[#f8fafc]">~40MB idle RAM</strong> compared to ~200MB+ in typical web-wrapped apps.</li>
                <li>Native OS sandboxing with strict Content Security Policy (CSP) blocking external script execution.</li>
              </ul>
            </div>

          </BentoCard>
        )}

        {/* =============================================================== */}
        {/* TAB 3: FUTURE ROADMAP & PLANS                                    */}
        {/* =============================================================== */}
        {activeTab === 'plans' && (
          <BentoCard hover={false} brackets={true} className="p-5 sm:p-7 md:p-12 flex flex-col gap-7 sm:gap-10 shadow-2xl leading-relaxed text-[#f8fafc] font-sans border-[#1e2e4a] bg-[#0c1322]">
            
            {/* Header */}
            <div className="flex flex-col gap-4 border-b border-[#1e2e4a] pb-6 sm:pb-8">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <StatusBadge label="ENGINEERING ROADMAP" variant="green" />
                <span className="text-xs font-mono text-[#4ade80]">// UPCOMING ARCHITECTURAL MILESTONES</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#f8fafc] uppercase tracking-tight flex items-center gap-3 font-sans">
                <i className="fa-solid fa-compass-drafting text-[#39ff14]"></i> Future Plans &amp; Capabilities
              </h2>
              <p className="text-sm md:text-base text-[#94a3b8] leading-relaxed">
                Vexta is actively evolving. Our roadmap focuses on expanding physical communication autonomy, adding richer media capabilities, and providing true off-grid resilience.
              </p>
            </div>

            {/* Upcoming Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* Plan 1: LoRa / Meshtastic Off-Grid Radio */}
              <div className="p-4 sm:p-6 bg-[#08101d] border border-[#1b3d22] rounded-[2px] flex flex-col gap-3 relative overflow-hidden group">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-[2px] bg-[#081a10] border border-[#1b3d22] flex items-center justify-center text-[#39ff14] text-lg shrink-0">
                    <i className="fa-solid fa-tower-broadcast"></i>
                  </div>
                  <span className="text-[10px] font-mono text-[#39ff14] bg-[#081a10] px-2 py-0.5 rounded-[2px] border border-[#1b3d22] uppercase font-bold">
                    PLANNED // HIGHEST PRIORITY
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#f8fafc] uppercase font-mono tracking-wider">
                  LoRa / Meshtastic Off-Grid Radio Mesh
                </h3>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Integration with LoRa radio devices and the Meshtastic protocol. Send and receive encrypted messages across long-distance peer radio frequencies with <strong className="text-[#f8fafc]">zero internet connection and zero cellular infrastructure</strong>—essential for natural disasters, emergency response, and remote operations.
                </p>
              </div>

              {/* Plan 2: Encrypted File & Media Transfer */}
              <div className="p-4 sm:p-6 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] flex flex-col gap-3 relative overflow-hidden group">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-[2px] bg-[#081a10] border border-[#1b3d22] flex items-center justify-center text-[#39ff14] text-lg shrink-0">
                    <i className="fa-solid fa-file-arrow-up"></i>
                  </div>
                  <span className="text-[10px] font-mono text-[#4ade80] bg-[#081a10] px-2 py-0.5 rounded-[2px] border border-[#1e2e4a] uppercase">
                    IN ROADMAP
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#f8fafc] uppercase font-mono tracking-wider">
                  End-to-End Encrypted File Sharing
                </h3>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Send documents, images, and attachments securely. Files will be chunked, encrypted locally on the sender's device with ephemeral keys, and streamed directly without ever existing in plaintext on any storage server.
                </p>
              </div>

              {/* Plan 3: Real-Time Voice & Video Calling */}
              <div className="p-4 sm:p-6 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] flex flex-col gap-3 relative overflow-hidden group">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-[2px] bg-[#081a10] border border-[#1b3d22] flex items-center justify-center text-[#39ff14] text-lg shrink-0">
                    <i className="fa-solid fa-phone-volume"></i>
                  </div>
                  <span className="text-[10px] font-mono text-[#4ade80] bg-[#081a10] px-2 py-0.5 rounded-[2px] border border-[#1e2e4a] uppercase">
                    IN ROADMAP
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#f8fafc] uppercase font-mono tracking-wider">
                  Encrypted Voice &amp; Video Calling
                </h3>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Real-time peer-to-peer (P2P) voice and video calls using WebRTC and LiveKit SFU architectures. Audio and video streams will establish direct device-to-device encrypted sessions, completely bypassing central servers.
                </p>
              </div>

              {/* Plan 4: Voice Messaging (Audio Notes) */}
              <div className="p-4 sm:p-6 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] flex flex-col gap-3 relative overflow-hidden group">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-[2px] bg-[#081a10] border border-[#1b3d22] flex items-center justify-center text-[#39ff14] text-lg shrink-0">
                    <i className="fa-solid fa-microphone"></i>
                  </div>
                  <span className="text-[10px] font-mono text-[#4ade80] bg-[#081a10] px-2 py-0.5 rounded-[2px] border border-[#1e2e4a] uppercase">
                    IN ROADMAP
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#f8fafc] uppercase font-mono tracking-wider">
                  Voice Notes &amp; Audio Snippets
                </h3>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Record and send instant voice snippets sealed with the same authenticated cipher suite as text messages. Automatically cleared when disappearing message timers are enabled.
                </p>
              </div>

              {/* Plan 5: Multi-Transport Seamless Failover */}
              <div className="p-4 sm:p-6 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] flex flex-col gap-3 relative overflow-hidden group">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-[2px] bg-[#081a10] border border-[#1b3d22] flex items-center justify-center text-[#39ff14] text-lg shrink-0">
                    <i className="fa-solid fa-network-wired"></i>
                  </div>
                  <span className="text-[10px] font-mono text-[#4ade80] bg-[#081a10] px-2 py-0.5 rounded-[2px] border border-[#1e2e4a] uppercase">
                    PLANNED
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#f8fafc] uppercase font-mono tracking-wider">
                  Multi-Transport Auto-Failover
                </h3>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Automatic switching between internet WebSocket relays, local Wi-Fi / Bluetooth peer discovery, and LoRa mesh radio nodes based on real-time network connectivity and environmental conditions.
                </p>
              </div>

              {/* Plan 6: Hardware Security Keys */}
              <div className="p-4 sm:p-6 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] flex flex-col gap-3 relative overflow-hidden group">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-[2px] bg-[#081a10] border border-[#1b3d22] flex items-center justify-center text-[#39ff14] text-lg shrink-0">
                    <i className="fa-solid fa-hard-drive"></i>
                  </div>
                  <span className="text-[10px] font-mono text-[#4ade80] bg-[#081a10] px-2 py-0.5 rounded-[2px] border border-[#1e2e4a] uppercase">
                    PLANNED
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#f8fafc] uppercase font-mono tracking-wider">
                  Hardware Security Key Support
                </h3>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Optional hardware-bound cryptographic key storage (FIDO2 / YubiKey / secure enclave hardware) for users who require tamper-proof physical key isolation.
                </p>
              </div>

            </div>

            {/* Bottom Vision Banner */}
            <div className="p-5 border border-[#1b3d22] bg-[#081a10] text-[#cbd5e1] rounded-[2px] flex gap-4 text-xs items-start leading-relaxed font-sans">
              <span className="text-lg text-[#39ff14] shrink-0 mt-0.5">
                <i className="fa-solid fa-lightbulb"></i>
              </span>
              <div>
                <strong className="font-semibold uppercase tracking-wider text-[#f8fafc] block mb-1 font-mono text-xs">
                  Sovereign Engineering Philosophy
                </strong>
                Every planned feature is evaluated against our core tenets: zero accounts, local key custody, zero telemetry, and maximum communication autonomy even when standard commercial telecom infrastructure fails.
              </div>
            </div>

          </BentoCard>
        )}

      </div>
    </div>
  );
}
