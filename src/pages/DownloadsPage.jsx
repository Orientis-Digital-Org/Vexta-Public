import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import confetti from 'canvas-confetti';
import BentoCard from '../components/ui/BentoCard';
import StatusBadge from '../components/ui/StatusBadge';
import CopyPill from '../components/ui/CopyPill';
import SectionHeader from '../components/ui/SectionHeader';

function detectUserPlatform() {
  if (typeof navigator === 'undefined') {
    return { id: 'other', label: 'your device' };
  }
  const raw = [
    navigator.userAgentData?.platform || '',
    navigator.platform || '',
    navigator.userAgent || '',
  ].join(' ');

  // Check Android before Linux since Android user-agents contain "Linux".
  if (/android/i.test(raw)) return { id: 'android', label: 'Android' };
  if (/win/i.test(raw)) return { id: 'windows', label: 'Windows' };
  if (/linux|x11/i.test(raw)) return { id: 'linux', label: 'Linux' };
  if (/iphone|ipad|ipod/i.test(raw)) return { id: 'other', label: 'iOS' };
  if (/mac/i.test(raw)) return { id: 'other', label: 'macOS' };
  return { id: 'other', label: 'your device' };
}

export default function DownloadsPage() {
  const {
    clientDownloads,
    olderDownloads,
    availableVersions,
    selectedVersion,
    selectReleaseByVersion,
    latestClientVersion,
    latestClientBuild,
    loading,
    downloadApiBaseUrl,
  } = useApp();

  const [verifyHashInput, setVerifyHashInput] = useState('');
  const [showArchive, setShowArchive] = useState(false);
  const [showVerifier, setShowVerifier] = useState(false);

  const detected = detectUserPlatform();

  // Case-insensitive release artifact matching
  const winSetup = clientDownloads.find((d) => {
    const fn = (d.filename || '').toLowerCase();
    return (
      d.key === 'windows_nsis' ||
      fn.endsWith('-setup.exe') ||
      (d.platform_key === 'windows' && fn.endsWith('.exe') && !fn.includes('portable'))
    );
  });
  const winPortable = clientDownloads.find((d) => {
    const fn = (d.filename || '').toLowerCase();
    return (
      d.key === 'windows_portable' ||
      (d.platform_key === 'windows' && (fn.includes('portable') || fn.endsWith('.zip')))
    );
  });
  const winMsi = clientDownloads.find((d) => {
    const fn = (d.filename || '').toLowerCase();
    return d.key === 'windows_msi' || fn.endsWith('.msi');
  });

  const latestAppImage = clientDownloads.find((d) => {
    const fn = (d.filename || '').toLowerCase();
    return d.key === 'linux_appimage' || (d.platform_key === 'linux' && fn.endsWith('.appimage'));
  });
  const latestDeb = clientDownloads.find((d) => {
    const fn = (d.filename || '').toLowerCase();
    return d.key === 'linux_deb' || (d.platform_key === 'linux' && fn.endsWith('.deb'));
  });
  const latestRpm = clientDownloads.find((d) => {
    const fn = (d.filename || '').toLowerCase();
    return d.key === 'linux_rpm' || (d.platform_key === 'linux' && fn.endsWith('.rpm'));
  });

  const latestApk = clientDownloads.find((d) => {
    const fn = (d.filename || '').toLowerCase();
    return d.platform_key === 'android' || d.key === 'android_apk' || fn.endsWith('.apk');
  });

  const triggerDownload = (dl) => {
    if (!dl) return;
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.75 },
        colors: ['#39ff14', '#22c55e', '#4ade80'],
      });
    } catch {}

    const fnLower = (dl.filename || '').toLowerCase();
    const isApk = dl.platform_key === 'android' || dl.key === 'android_apk' || fnLower.endsWith('.apk');
    let downloadFilename = dl.filename || '';
    if (isApk && downloadFilename && !downloadFilename.toLowerCase().endsWith('.apk')) {
      downloadFilename = `${downloadFilename}.apk`;
    }

    const base = downloadApiBaseUrl || 'https://downloads.orientis.digital';
    const rawUrl = dl.url ? dl.url.replace(/https?:\/\/(?:downloads\.)?nexusec\.(?:space|com)/gi, base) : '';
    const target = dl.target || dl.platform_key || 'windows';
    const url =
      rawUrl ||
      (downloadFilename && downloadFilename.includes('.')
        ? `${base}/vexta/${downloadFilename}`
        : dl.version
        ? `${base}/api/v1/apps/vexta/download/${dl.version}/${target}`
        : `${base}/api/v1/apps/vexta/download/${target}`);

    const link = document.createElement('a');
    link.href = url;
    if (downloadFilename) {
      link.setAttribute('download', downloadFilename);
    }
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
    }, 150);
  };

  // Check if entered hash matches any download
  const allDownloadsList = [...clientDownloads, ...olderDownloads];
  const matchingDownload = verifyHashInput.trim()
    ? allDownloadsList.find((d) => d.sha256 && d.sha256.toLowerCase() === verifyHashInput.trim().toLowerCase())
    : null;

  const currentVerDisplay = selectedVersion || latestClientVersion;
  const currentBuildDisplay = latestClientBuild ? ` (b${latestClientBuild})` : '';

  const platforms = {
    windows: {
      id: 'windows',
      title: 'Windows',
      archLabel: 'x64 (Windows 10 / 11)',
      iconClass: 'fa-brands fa-windows',
      badge: { label: 'STABLE', variant: 'green' },
      releaseTag: currentVerDisplay ? `// RELEASE: v${currentVerDisplay}${currentBuildDisplay}` : null,
      description:
        'Fast native client for Windows desktops and laptops. Includes automatic local vault management, signed in-app updates, and background notifications.',
      primary: {
        label: 'DOWNLOAD SETUP (.EXE)',
        size: winSetup?.size,
        onClick: () =>
          triggerDownload(
            winSetup || { target: 'windows_nsis', platform_key: 'windows', version: currentVerDisplay }
          ),
      },
      secondaries: [
        winPortable && {
          label: 'PORTABLE (.EXE)',
          size: winPortable.size,
          iconClass: 'fa-solid fa-bolt',
          onClick: () => triggerDownload(winPortable),
        },
        winMsi && {
          label: 'ENTERPRISE (.MSI)',
          size: winMsi.size,
          iconClass: 'fa-solid fa-box-archive',
          onClick: () => triggerDownload(winMsi),
        },
      ].filter(Boolean),
      sha256: winSetup?.sha256 || winPortable?.sha256 || winMsi?.sha256 || '',
      footerLink: null,
    },
    linux: {
      id: 'linux',
      title: 'Linux',
      archLabel: 'x86_64 (AppImage, .deb, .rpm)',
      iconClass: 'fa-brands fa-linux',
      badge: { label: 'STABLE', variant: 'green' },
      releaseTag: currentVerDisplay ? `// RELEASE: v${currentVerDisplay}${currentBuildDisplay}` : null,
      description:
        'Universal AppImage with signed in-app updates for any distro, plus native Debian/Ubuntu (.deb) and Fedora/RHEL (.rpm) system packages.',
      primary: {
        label: 'DOWNLOAD APPIMAGE',
        size: latestAppImage?.size,
        onClick: () =>
          triggerDownload(
            latestAppImage || { target: 'linux_appimage', platform_key: 'linux', version: currentVerDisplay }
          ),
      },
      secondaries: [
        latestDeb && {
          label: 'DEBIAN / UBUNTU (.DEB)',
          size: latestDeb.size,
          iconClass: 'fa-solid fa-cube',
          onClick: () => triggerDownload(latestDeb),
        },
        latestRpm && {
          label: 'FEDORA / RHEL (.RPM)',
          size: latestRpm.size,
          iconClass: 'fa-solid fa-box',
          onClick: () => triggerDownload(latestRpm),
        },
      ].filter(Boolean),
      sha256: latestAppImage?.sha256 || latestDeb?.sha256 || latestRpm?.sha256 || '',
      footerLink: {
        to: '/docs#linux-install',
        label: 'Linux installation guide',
      },
    },
    android: {
      id: 'android',
      title: 'Android',
      archLabel: 'ARM64 (Android 8.0+)',
      iconClass: 'fa-brands fa-android',
      badge: { label: 'MOBILE', variant: 'neon' },
      releaseTag: currentVerDisplay
        ? `// RELEASE: v${currentVerDisplay}${latestApk?.build_number ? ` (b${latestApk.build_number})` : currentBuildDisplay}`
        : null,
      description:
        'Standalone mobile package for Android phones and tablets. Direct APK sideload with zero Google Play services requirement.',
      primary: {
        label: 'DOWNLOAD APK (.APK)',
        size: latestApk?.size,
        onClick: () =>
          triggerDownload(
            latestApk || { target: 'android', platform_key: 'android', version: currentVerDisplay }
          ),
      },
      secondaries: [],
      note: 'Supports Android 8.0+ / Universal ARM64 APK',
      sha256: latestApk?.sha256 || '',
      footerLink: null,
    },
  };

  const isKnownPlatform = ['windows', 'linux', 'android'].includes(detected.id);
  const recommendedPlatform = isKnownPlatform ? platforms[detected.id] : null;
  const otherPlatforms = isKnownPlatform
    ? Object.values(platforms).filter((p) => p.id !== detected.id)
    : Object.values(platforms);

  const renderPlatformCard = (plat, { featured = false } = {}) => (
    <BentoCard
      key={plat.id}
      hover={!featured}
      brackets={true}
      className={
        featured
          ? 'p-5 sm:p-7 md:p-8 flex flex-col gap-6 bg-[#0c1322] border-[#22c55e]/60 shadow-[0_0_28px_rgba(34,197,94,0.12)]'
          : 'p-5 sm:p-6 md:p-7 flex flex-col justify-between gap-6 bg-[#0c1322] border-[#1e2e4a] hover:border-[#22c55e] transition-colors'
      }
    >
      <div className={featured ? 'flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6' : 'flex flex-col gap-4'}>
        <div className="flex flex-col gap-4 flex-1 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={
                  featured
                    ? 'w-14 h-14 rounded-[2px] bg-[#081a10] border border-[#22c55e]/50 flex items-center justify-center text-[#39ff14] text-3xl shrink-0'
                    : 'w-12 h-12 rounded-[2px] bg-[#081a10] border border-[#1b3d22] flex items-center justify-center text-[#39ff14] text-2xl shrink-0'
                }
              >
                <i className={plat.iconClass}></i>
              </div>
              <div className="flex flex-col min-w-0">
                <h2 className={featured ? 'text-xl sm:text-2xl font-bold text-[#f8fafc] uppercase font-mono' : 'text-lg font-bold text-[#f8fafc] uppercase font-mono'}>
                  {plat.title}
                </h2>
                <span className="text-xs font-mono text-[#94a3b8]">{plat.archLabel}</span>
              </div>
            </div>
            <StatusBadge
              label={featured ? 'DETECTED FOR YOUR SYSTEM' : plat.badge.label}
              variant={featured ? 'neon' : plat.badge.variant}
              pulse={featured}
            />
          </div>

          {plat.releaseTag && (
            <div className="text-xs font-mono text-[#4ade80] bg-[#081a10] px-2.5 py-1.5 rounded-[2px] border border-[#1b3d22] self-start">
              {plat.releaseTag}
            </div>
          )}

          <p className={featured ? 'text-xs sm:text-sm text-[#cbd5e1] leading-relaxed max-w-2xl' : 'text-xs text-[#94a3b8] leading-relaxed'}>
            {plat.description}
          </p>

          {plat.footerLink && (
            <div>
              <Link
                to={plat.footerLink.to}
                className="inline-flex items-center gap-2 text-xs font-mono text-[#4ade80] hover:text-[#39ff14] transition-colors no-underline"
              >
                <i className="fa-solid fa-book-open text-[11px]"></i>
                <span className="underline underline-offset-4">{plat.footerLink.label}</span>
                <i className="fa-solid fa-arrow-right text-[10px]"></i>
              </Link>
            </div>
          )}
        </div>

        {featured && (
          <div className="flex flex-col gap-2.5 w-full lg:w-80 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#1e2e4a] lg:pl-6">
            <button
              onClick={plat.primary.onClick}
              className="btn-cyber-primary w-full py-3 px-4 text-xs font-mono flex items-center justify-between gap-2 cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <i className="fa-solid fa-download text-xs text-[#39ff14]"></i>
                <span>{plat.primary.label}</span>
              </span>
              {plat.primary.size && <span className="text-[11px] text-[#94a3b8] font-normal">{plat.primary.size}</span>}
            </button>

            {plat.secondaries.map((sec) => (
              <button
                key={sec.label}
                onClick={sec.onClick}
                className="btn-cyber-ghost w-full py-2.5 px-4 text-xs font-mono flex items-center justify-between gap-2 cursor-pointer hover:border-[#22c55e] hover:text-[#4ade80]"
              >
                <span className="flex items-center gap-2">
                  {sec.iconClass && <i className={`${sec.iconClass} text-xs`}></i>}
                  <span>{sec.label}</span>
                </span>
                {sec.size && <span className="text-[11px] text-[#94a3b8]">{sec.size}</span>}
              </button>
            ))}

            {plat.note && (
              <div className="text-[11px] font-mono text-[#94a3b8] text-center py-1">{plat.note}</div>
            )}

            {plat.sha256 && (
              <CopyPill
                text={plat.sha256}
                displayValue={`SHA: ${plat.sha256.slice(0, 16)}...`}
                className="w-full mt-1"
              />
            )}
          </div>
        )}
      </div>

      {!featured && (
        <div className="flex flex-col gap-2.5 pt-4 border-t border-[#1e2e4a]">
          <button
            onClick={plat.primary.onClick}
            className="btn-cyber-primary w-full py-2.5 px-4 text-xs font-mono flex items-center justify-between gap-2 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <i className="fa-solid fa-download text-xs text-[#39ff14]"></i>
              <span>{plat.primary.label}</span>
            </span>
            {plat.primary.size && <span className="text-[11px] text-[#94a3b8] font-normal">{plat.primary.size}</span>}
          </button>

          {plat.secondaries.map((sec) => (
            <button
              key={sec.label}
              onClick={sec.onClick}
              className="btn-cyber-ghost w-full py-2 px-4 text-xs font-mono flex items-center justify-between gap-2 cursor-pointer hover:border-[#22c55e] hover:text-[#4ade80]"
            >
              <span className="flex items-center gap-2">
                {sec.iconClass && <i className={`${sec.iconClass} text-xs`}></i>}
                <span>{sec.label}</span>
              </span>
              {sec.size && <span className="text-[11px] text-[#94a3b8]">{sec.size}</span>}
            </button>
          ))}

          {plat.note && (
            <div className="text-[11px] font-mono text-[#94a3b8] text-center py-1">{plat.note}</div>
          )}

          {plat.sha256 && (
            <CopyPill
              text={plat.sha256}
              displayValue={`SHA: ${plat.sha256.slice(0, 16)}...`}
              className="w-full mt-1"
            />
          )}
        </div>
      )}
    </BentoCard>
  );

  return (
    <div className="flex flex-col gap-10 py-4 w-full min-h-[75vh]">
      {/* 1. Header */}
      <SectionHeader
        tag="OFFICIAL BINARIES"
        title="Download Vexta Client"
        description="Select your operating system to download the official native client. No phone number or account required."
      />

      {loading ? (
        /* LOADING STATE */
        <BentoCard hover={false} brackets={true} className="p-5 sm:p-8 md:p-12 border-[#1e2e4a] bg-[#0c1322] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-5 w-full md:w-auto">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[2px] bg-[#081a10] border border-[#1b3d22] flex items-center justify-center text-[#39ff14] text-xl sm:text-2xl shrink-0">
              <i className="fa-solid fa-cloud-arrow-down animate-bounce"></i>
            </div>
            <div className="flex flex-col text-left flex-1 gap-1 min-w-0">
              <span className="text-sm sm:text-base font-mono font-semibold text-[#f8fafc] uppercase tracking-wider">
                Querying Release Repositories...
              </span>
              <span className="text-xs text-[#94a3b8] font-mono">
                Fetching verified binary manifests and signed checksums
              </span>
            </div>
          </div>
          <div className="w-full md:w-40 h-10 rounded-[2px] bg-[#08101d] border border-[#1e2e4a] flex items-center justify-center font-mono text-xs text-[#4ade80] uppercase tracking-wider shrink-0">
            <i className="fa-solid fa-circle-notch fa-spin mr-2 text-[#39ff14]"></i>
            Connecting
          </div>
        </BentoCard>
      ) : (
        <div className="flex flex-col gap-8">
          {/* 2. Platform-Prioritized Downloads */}
          {recommendedPlatform ? (
            <>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#4ade80]">
                    // Recommended for {detected.label}
                  </span>
                </div>
                {renderPlatformCard(recommendedPlatform, { featured: true })}
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <h2 className="text-sm font-mono font-semibold uppercase tracking-wider text-[#cbd5e1] shrink-0">
                    Available for Other Platforms
                  </h2>
                  <div className="h-px bg-[#1e2e4a] flex-1"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {otherPlatforms.map((plat) => renderPlatformCard(plat))}
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-6">
              <div className="p-3.5 px-4 bg-[#08101d] border border-[#1e2e4a] rounded-[2px] flex items-center gap-3 text-xs font-mono text-[#94a3b8]">
                <i className="fa-solid fa-circle-info text-[#4ade80] shrink-0"></i>
                <span>
                  Detected <strong className="text-[#f8fafc]">{detected.label}</strong> — official native builds are currently available for Windows, Linux, and Android below.
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {otherPlatforms.map((plat) => renderPlatformCard(plat))}
              </div>
            </div>
          )}

          {/* 3. OPTIONAL VERIFIER & ARCHIVE ACCORDIONS */}
          <div className="flex flex-col gap-4 mt-2">
            {/* SHA-256 Checksum Verifier Card */}
            <BentoCard hover={false} brackets={true} className="p-0 overflow-hidden bg-[#0c1322] border-[#1e2e4a]">
              <button
                onClick={() => setShowVerifier(!showVerifier)}
                className="w-full p-4 md:p-5 flex items-center justify-between gap-3 text-left text-xs font-mono font-semibold uppercase text-[#4ade80] hover:text-[#39ff14] bg-[#08101d] transition-colors cursor-pointer select-none"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <i className="fa-solid fa-fingerprint text-sm text-[#39ff14] shrink-0"></i>
                  <span>VERIFY SHA-256 RELEASE CHECKSUM</span>
                </span>
                <i className={`fa-solid ${showVerifier ? 'fa-chevron-up' : 'fa-chevron-down'} text-xs text-[#94a3b8] shrink-0`}></i>
              </button>

              {showVerifier && (
                <div className="p-4 sm:p-6 border-t border-[#1e2e4a] flex flex-col gap-4 bg-[#070b12]">
                  <input
                    type="text"
                    value={verifyHashInput}
                    onChange={(e) => setVerifyHashInput(e.target.value)}
                    placeholder="Paste SHA-256 hash to test match against official release..."
                    className="w-full bg-[#0c1322] border border-[#1e2e4a] rounded-[2px] p-3.5 font-mono text-xs text-[#f8fafc] focus:outline-none focus:border-[#22c55e] placeholder:text-[#64748b]"
                  />

                  {verifyHashInput.trim() && (
                    <div>
                      {matchingDownload ? (
                        <div className="p-3.5 rounded-[2px] bg-[#062016] border border-[#22c55e]/50 flex items-start sm:items-center gap-3 text-xs font-mono text-[#39ff14]">
                          <i className="fa-solid fa-circle-check text-base text-[#22c55e] shrink-0 mt-0.5 sm:mt-0"></i>
                          <span className="break-words min-w-0">
                            <strong>CHECKSUM VERIFIED:</strong> Matches official release <strong>{matchingDownload.filename}</strong>
                          </span>
                        </div>
                      ) : (
                        <div className="p-3.5 rounded-[2px] bg-[#2b0d0d] border border-[#ef4444]/50 flex items-start sm:items-center gap-3 text-xs font-mono text-[#f87171]">
                          <i className="fa-solid fa-triangle-exclamation text-base text-[#ef4444] shrink-0 mt-0.5 sm:mt-0"></i>
                          <span className="break-words min-w-0">
                            <strong>NO MATCH FOUND:</strong> Checksum does not match any official release artifacts.
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </BentoCard>

            {/* Release History Archive Card */}
            <BentoCard hover={false} brackets={true} className="p-0 overflow-hidden bg-[#0c1322] border-[#1e2e4a]">
              <button
                onClick={() => setShowArchive(!showArchive)}
                className="w-full p-4 md:p-5 flex items-center justify-between gap-3 text-left text-xs font-mono font-semibold uppercase text-[#4ade80] hover:text-[#39ff14] bg-[#08101d] transition-colors cursor-pointer select-none"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <i className="fa-solid fa-clock-rotate-left text-sm text-[#22c55e] shrink-0"></i>
                  <span>RELEASE ARCHIVE &amp; HISTORICAL VERSIONS</span>
                </span>
                <i className={`fa-solid ${showArchive ? 'fa-chevron-up' : 'fa-chevron-down'} text-xs text-[#94a3b8] shrink-0`}></i>
              </button>

              {showArchive && (
                <div className="p-4 sm:p-6 border-t border-[#1e2e4a] flex flex-col gap-4 bg-[#070b12]">
                  {availableVersions && availableVersions.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-[#94a3b8] mr-1">// FILTER VERSION:</span>
                      {availableVersions.map((v) => (
                        <button
                          key={v}
                          onClick={() => selectReleaseByVersion(v)}
                          className={`px-3 py-1 rounded-[2px] font-mono text-xs uppercase cursor-pointer transition-all ${
                            (selectedVersion || latestClientVersion) === v
                              ? 'bg-[#081a10] text-[#39ff14] border border-[#1b3d22] font-semibold'
                              : 'bg-[#08101d] text-[#94a3b8] hover:text-[#f8fafc] border border-[#1e2e4a]'
                          }`}
                        >
                          v{v}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                    {olderDownloads.length > 0 ? (
                      olderDownloads.map((dl) => (
                        <div
                          key={dl.filename}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 p-3 rounded-[2px] bg-[#0c1322] border border-[#1e2e4a] text-xs font-mono"
                        >
                          <div className="min-w-0 flex-1 flex flex-wrap sm:flex-nowrap items-center gap-x-2.5 gap-y-1">
                            <span className="text-[#39ff14] font-semibold shrink-0">
                              v{dl.version}
                              {dl.build_number ? ` (b${dl.build_number})` : ''}
                            </span>
                            <span className="text-[#cbd5e1] truncate min-w-0">{dl.filename}</span>
                          </div>
                          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                            <span className="text-[#94a3b8] text-[11px]">{dl.size}</span>
                            <button
                              onClick={() => triggerDownload(dl)}
                              className="btn-cyber-primary px-3 py-1.5 h-auto min-h-0 text-xs"
                            >
                              GET
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-xs font-mono text-[#94a3b8] text-center py-3">
                        No older releases archived.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </BentoCard>
          </div>
        </div>
      )}
    </div>
  );
}
