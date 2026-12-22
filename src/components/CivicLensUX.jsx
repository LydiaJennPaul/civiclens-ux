import React, { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Globe,
  KeyRound,
  Layers,
  Loader2,
  Sparkles,
  Upload,
  Users,
  X,
} from "lucide-react";

const DEMO_AUDITS = [
  {
    id: "bus-pass",
    label: "Chennai Bus Pass Renewal",
    screen_title: "MTC Bus Pass Renewal — Step 2",
    overall_score: 54,
    reading_grade_estimate: 11.4,
    summary:
      "Low-contrast helper text and dense legal terminology cause mobile users to abandon the form before uploading proof of address. Rewriting labels in plain English and Tamil and enlarging tap targets will likely cut submission errors significantly.",
    wcag_contrast_issues: [
      {
        id: "c1",
        element: "Helper caption under DOB field",
        wcag_criterion: "1.4.3",
        severity: "critical",
        estimated_contrast_ratio: "2.4:1",
        needs_dom_verification: true,
        issue:
          "Light gray helper text (#9CA3AF) on white background is hard to read outdoors.",
        recommended_fix: "Darken text to at least #4B5563 (7.0:1+ contrast ratio).",
        bbox: { x: 4, y: 27, width: 58, height: 6 },
      },
      {
        id: "c2",
        element: "Disabled-looking Submit button",
        wcag_criterion: "1.4.11",
        severity: "high",
        estimated_contrast_ratio: "2.9:1",
        needs_dom_verification: true,
        issue: "Active primary CTA looks faded and lacks clear visual hierarchy.",
        recommended_fix: "Use solid high-contrast fill (#0F766E) with white bold text.",
        bbox: { x: 4, y: 88, width: 92, height: 9 },
      },
    ],
    form_friction_issues: [
      {
        id: "f1",
        element: "Document upload dropzone",
        category: "tap_target_size",
        severity: "high",
        cognitive_load_note:
          "Tiny 'Browse' link is hard to tap with one hand on a commuter bus.",
        recommended_fix:
          "Make the entire upload box a tappable 56px+ button with camera option.",
        bbox: { x: 4, y: 50, width: 92, height: 18 },
      },
      {
        id: "f2",
        element: "Concession Category dropdown",
        category: "missing_or_weak_label",
        severity: "medium",
        cognitive_load_note:
          "Uses internal codes (CAT-B1, CAT-S2) instead of plain categories.",
        recommended_fix:
          "Replace codes with 'Student', 'Senior Citizen (60+)', and 'General'.",
        bbox: { x: 4, y: 36, width: 92, height: 11 },
      },
    ],
    plain_language_rewrites: [
      {
        id: "p1",
        location: "Top instruction banner",
        original_text:
          "Applicants seeking subsidized transit entitlement must furnish attested domicile credentials prior to biometric verification.",
        rewritten_text:
          "To renew your bus pass, upload one clear photo of your address proof before your visit.",
        localized_rewrite:
          "பஸ் பாஸ் புதுப்பிக்க, நேரில் வரும் முன் உங்கள் முகவரிச் சான்றின் தெளிவான புகைப்படத்தை பதிவேற்றவும்.",
        why_it_helps:
          "Removes 4 bureaucratic words and drops reading level from Grade 12 to Grade 6.",
        preserves_legal_meaning: true,
      },
      {
        id: "p2",
        location: "Upload helper text",
        original_text: "Max permissible payload: 2048 KB (.PDF/.JPEG exclusively).",
        rewritten_text: "Upload a JPG or PDF file smaller than 2 MB.",
        localized_rewrite: "2 MB-க்கு குறைவான JPG அல்லது PDF கோப்பை பதிவேற்றவும்.",
        why_it_helps: "Replaces 'payload' and 'KB' math with everyday language.",
        preserves_legal_meaning: true,
      },
    ],
    persona_impact: [
      {
        persona: "first_time_smartphone_user",
        top_blocker: "Cannot tell what 'CAT-B1' means or which file type works.",
        quick_win: "Add simple icon-backed choices and a 'Take Photo' button.",
      },
      {
        persona: "low_vision_screen_reader_user",
        top_blocker: "Low-contrast helper text and unlabeled upload trigger.",
        quick_win: "Darken caption color and add descriptive aria-label on upload box.",
      },
      {
        persona: "rushed_commuter",
        top_blocker: "Tiny tap target causes mis-taps while standing.",
        quick_win: "Increase button height to 48px-56px and pin primary CTA at bottom.",
      },
    ],
    handoff_actions: [
      {
        owner: "ux_designer",
        action: "Increase upload box & CTA height to 52px+",
        estimated_effort: "quick_win",
      },
      {
        owner: "frontend_dev",
        action: "Darken helper text token to #4B5563",
        estimated_effort: "quick_win",
      },
      {
        owner: "content_writer",
        action: "Approve EN + தமிழ் plain-language strings",
        estimated_effort: "medium",
      },
    ],
  },
  {
    id: "opd-intake",
    label: "Govt Hospital OPD Intake",
    screen_title: "OPD Token Registration — Mobile",
    overall_score: 61,
    reading_grade_estimate: 10.2,
    summary:
      "Patients are forced to pick a medical specialty using formal Latin terms before getting a token. Adding symptom-based plain-language labels and fixing tiny radio buttons will make registration much faster.",
    wcag_contrast_issues: [
      {
        id: "c3",
        element: "Emergency notice banner",
        wcag_criterion: "1.4.3",
        severity: "critical",
        estimated_contrast_ratio: "2.6:1",
        needs_dom_verification: true,
        issue: "Pale red text on pink background fails readability for stressed patients.",
        recommended_fix: "Use #991B1B text on #FEE2E2 background.",
        bbox: { x: 6, y: 12, width: 88, height: 10 },
      },
    ],
    form_friction_issues: [
      {
        id: "f3",
        element: "Department selector",
        category: "field_overload",
        severity: "high",
        cognitive_load_note:
          "Lists 'Otolaryngology' and 'Orthopedics' without everyday hints.",
        recommended_fix: "Show 'ENT (Ear, Nose, Throat)' and 'Bones & Joints'.",
        bbox: { x: 6, y: 38, width: 88, height: 22 },
      },
      {
        id: "f4",
        element: "Phone OTP input",
        category: "error_prevention",
        severity: "medium",
        cognitive_load_note:
          "No 'Resend OTP' timer or clear hint when SMS is delayed.",
        recommended_fix:
          "Display a 30-second countdown and clear 'Send OTP again' button.",
        bbox: { x: 6, y: 66, width: 88, height: 12 },
      },
    ],
    plain_language_rewrites: [
      {
        id: "p3",
        location: "Department heading",
        original_text: "Designate Clinical Specialty for Outpatient Triage",
        rewritten_text: "Which doctor do you need to see today?",
        localized_rewrite: "இன்று நீங்கள் எந்த மருத்துவரைப் பார்க்க வேண்டும்?",
        why_it_helps:
          "Patients immediately understand what to pick without medical jargon.",
        preserves_legal_meaning: true,
      },
    ],
    persona_impact: [
      {
        persona: "first_time_smartphone_user",
        top_blocker: "Unfamiliar medical department names.",
        quick_win: "Pair each specialty with body-part/symptom hints.",
      },
      {
        persona: "low_vision_screen_reader_user",
        top_blocker: "Pale red emergency notice blends into the background.",
        quick_win: "Boost contrast and prepend an alert icon with ARIA role='alert'.",
      },
      {
        persona: "rushed_commuter",
        top_blocker: "Waiting without knowing when OTP can be resent.",
        quick_win: "Add a visible 30s resend countdown.",
      },
    ],
    handoff_actions: [
      {
        owner: "content_writer",
        action: "Map medical departments to plain EN + தமிழ் labels",
        estimated_effort: "quick_win",
      },
      {
        owner: "frontend_dev",
        action: "Add role='alert' and 30s OTP resend timer",
        estimated_effort: "medium",
      },
    ],
  },
];

const SEVERITY_STYLES = {
  critical: "bg-red-600 text-white border-red-700",
  high: "bg-amber-500 text-slate-950 border-amber-600",
  medium: "bg-sky-600 text-white border-sky-700",
  low: "bg-slate-600 text-white border-slate-700",
};

const PERSONA_LABELS = {
  first_time_smartphone_user: "First-Time Smartphone User",
  low_vision_screen_reader_user: "Low-Vision / Screen Reader",
  rushed_commuter: "Rushed Commuter",
};

function MockCivicWireframe({ auditId }) {
  if (auditId === "opd-intake") {
    return (
      <div className="w-full h-full bg-white p-5 flex flex-col justify-between text-slate-800 select-none">
        <div>
          <div className="text-xs font-bold tracking-wider uppercase text-teal-700 mb-2">
            Govt Hospital OPD Portal
          </div>
          <div className="p-2.5 rounded-lg bg-rose-50 text-rose-300 text-xs font-medium mb-4 border border-rose-100">
            Emergency: Proceed directly to Casualty Wing for acute cardiac or trauma symptoms.
          </div>
          <div className="text-sm font-semibold mb-1">
            Designate Clinical Specialty for Outpatient Triage
          </div>
          <div className="text-xs text-slate-400 mb-4">
            Select one department below:
          </div>
          <div className="space-y-2 mb-5">
            {["General Medicine", "Otolaryngology", "Orthopedics", "Ophthalmology"].map(
              (dept) => (
                <div
                  key={dept}
                  className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 text-xs"
                >
                  <span className="w-3.5 h-3.5 rounded-full border border-slate-300 inline-block" />
                  <span>{dept}</span>
                </div>
              )
            )}
          </div>
          <div className="border border-slate-200 rounded-lg p-3 bg-slate-50">
            <div className="text-[11px] text-slate-500 mb-1">Enter 6-digit OTP</div>
            <div className="h-8 bg-white border border-slate-200 rounded px-2 flex items-center text-xs text-slate-300">
              • • • • • •
            </div>
          </div>
        </div>
        <div className="h-10 rounded-lg bg-teal-700 text-white text-xs font-semibold flex items-center justify-center">
          Generate OPD Token
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white p-5 flex flex-col justify-between text-slate-800 select-none">
      <div>
        <div className="text-xs font-bold tracking-wider uppercase text-teal-700 mb-2">
          MTC Chennai • Bus Pass Renewal
        </div>
        <div className="text-[11px] bg-slate-100 text-slate-500 p-2.5 rounded-lg mb-4 leading-relaxed">
          Applicants seeking subsidized transit entitlement must furnish attested
          domicile credentials prior to biometric verification.
        </div>
        <div className="mb-4">
          <div className="text-xs font-semibold mb-1">Date of Birth</div>
          <div className="h-9 rounded-lg border border-slate-300 px-3 flex items-center text-xs text-slate-400">
            DD / MM / YYYY
          </div>
          <div className="text-[10px] text-gray-300 mt-1">
            Enter date strictly matching Aadhaar records
          </div>
        </div>
        <div className="mb-4">
          <div className="text-xs font-semibold mb-1">Concession Category</div>
          <div className="h-9 rounded-lg border border-slate-300 px-3 flex items-center justify-between text-xs text-slate-600">
            <span>CAT-B1 (Default)</span>
            <span>▾</span>
          </div>
        </div>
        <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center bg-slate-50">
          <div className="text-xs font-medium text-slate-600 mb-1">
            Upload Address Proof
          </div>
          <div className="text-[10px] text-slate-400 mb-1">
            Max permissible payload: 2048 KB (.PDF/.JPEG exclusively)
          </div>
          <span className="text-[11px] text-teal-600 underline">Browse file</span>
        </div>
      </div>
      <div className="h-10 rounded-lg bg-teal-200 text-white text-xs font-semibold flex items-center justify-center mt-4">
        Submit Renewal Application
      </div>
    </div>
  );
}

export default function CivicLensUX() {
  const [activeDemoId, setActiveDemoId] = useState(DEMO_AUDITS[0].id);
  const [customAudit, setCustomAudit] = useState(null);
  const [selectedPinId, setSelectedPinId] = useState("c1");
  const [bilingual, setBilingual] = useState(true);
  const [activeTab, setActiveTab] = useState("issues");
  const [uploadedImage, setUploadedImage] = useState(null);
  const [apiKey, setApiKey] = useState(() => sessionStorage.getItem("civiclens_xai_key") || "");
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditError, setAuditError] = useState("");
  const [showExportToast, setShowExportToast] = useState(false);
  const fileInputRef = useRef(null);

  const demoAudit = useMemo(
    () => DEMO_AUDITS.find((a) => a.id === activeDemoId) || DEMO_AUDITS[0],
    [activeDemoId]
  );

  // Use live custom audit when available; otherwise show demo only when no custom image is uploaded
  const audit = uploadedImage ? customAudit : demoAudit;

  const allIssues = useMemo(() => {
    if (!audit) return [];
    const contrast = (audit.wcag_contrast_issues || []).map((item) => ({
      ...item,
      kind: "WCAG Contrast",
      criterion: `WCAG ${item.wcag_criterion}`,
    }));
    const friction = (audit.form_friction_issues || []).map((item) => ({
      ...item,
      kind: "Form Friction",
      criterion: (item.category || "friction").replaceAll("_", " "),
      issue: item.cognitive_load_note,
    }));
    return [...contrast, ...friction];
  }, [audit]);

  const runLiveAudit = async (imageDataUrl, fileName, overrideKey) => {
    const keyToUse = (overrideKey ?? apiKey).trim();
    setIsAuditing(true);
    setAuditError("");
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(keyToUse ? { "x-api-key": keyToUse } : {}),
        },
        body: JSON.stringify({ imageBase64: imageDataUrl, fileName }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Audit request failed.");
      }
      if (data.mode === "demo") {
        setCustomAudit(null);
        setAuditError(
          data.message || "Enter an xAI API key (BYOK) to run a live audit on this screenshot."
        );
        return;
      }
      if (data.audit) {
        setCustomAudit(data.audit);
        const firstId =
          data.audit.wcag_contrast_issues?.[0]?.id ||
          data.audit.form_friction_issues?.[0]?.id ||
          null;
        setSelectedPinId(firstId);
        setActiveTab("issues");
      }
    } catch (err) {
      setCustomAudit(null);
      setAuditError(err.message || "Could not complete live audit.");
    } finally {
      setIsAuditing(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setUploadedImage({ url: dataUrl, name: file.name });
      setCustomAudit(null);
      setSelectedPinId(null);
      setAuditError("");
      if (apiKey.trim()) {
        runLiveAudit(dataUrl, file.name);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSaveKey = (newKey) => {
    const trimmed = newKey.trim();
    setApiKey(trimmed);
    if (trimmed) {
      sessionStorage.setItem("civiclens_xai_key", trimmed);
    } else {
      sessionStorage.removeItem("civiclens_xai_key");
    }
    setShowKeyModal(false);
    if (trimmed && uploadedImage) {
      runLiveAudit(uploadedImage.url, uploadedImage.name, trimmed);
    }
  };

  const handleResetDemo = () => {
    setUploadedImage(null);
    setCustomAudit(null);
    setAuditError("");
    setIsAuditing(false);
    setSelectedPinId(demoAudit.wcag_contrast_issues?.[0]?.id || null);
  };

  const handleExportJson = () => {
    if (!audit) return;
    const blob = new Blob([JSON.stringify(audit, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${audit.id || "custom"}-civiclens-audit.json`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportToast(true);
    setTimeout(() => setShowExportToast(false), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-slate-800 bg-slate-900/90 px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-300">
            <Eye className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold leading-tight">CivicLens UX</h1>
            <p className="text-xs text-slate-400">
              Public-Service Accessibility &amp; Plain-Language Auditor
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={activeDemoId}
            onChange={(e) => {
              setActiveDemoId(e.target.value);
              setUploadedImage(null);
              setCustomAudit(null);
              setAuditError("");
              const next = DEMO_AUDITS.find((d) => d.id === e.target.value);
              setSelectedPinId(next?.wcag_contrast_issues?.[0]?.id || null);
            }}
            className="bg-slate-800 border border-slate-700 text-xs rounded-lg px-3 py-2 text-slate-100"
          >
            {DEMO_AUDITS.map((demo) => (
              <option key={demo.id} value={demo.id}>
                Demo: {demo.label}
              </option>
            ))}
          </select>

          <button
            onClick={() => setBilingual((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border transition ${
              bilingual
                ? "bg-teal-600 border-teal-500 text-white"
                : "bg-slate-800 border-slate-700 text-slate-300"
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            {bilingual ? "EN + தமிழ்" : "EN Only"}
          </button>

          <button
            onClick={() => setShowKeyModal(true)}
            className={`inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border transition ${
              apiKey
                ? "bg-emerald-700/80 border-emerald-500 text-white"
                : "bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200"
            }`}
            title="Configure Bring Your Own Key (stored in sessionStorage only)"
          >
            <KeyRound className="w-3.5 h-3.5" />
            {apiKey ? "BYOK Connected" : "API Key (BYOK)"}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload Screen
          </button>

          <button
            onClick={handleExportJson}
            disabled={!audit}
            className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-medium"
          >
            <Download className="w-3.5 h-3.5" />
            Export JSON
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden">
        {/* Left Canvas Area */}
        <section className="lg:col-span-7 p-4 md:p-6 flex flex-col items-center justify-center bg-slate-950 border-b lg:border-b-0 lg:border-r border-slate-800">
          <div className="w-full max-w-md flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-200">
                {audit ? audit.screen_title : uploadedImage?.name || "Custom Screenshot"}
              </h2>
              <p className="text-xs text-slate-400">
                {uploadedImage
                  ? `Custom upload: ${uploadedImage.name}`
                  : "Interactive Demo Frame"}
              </p>
            </div>
            {uploadedImage && (
              <button
                onClick={handleResetDemo}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" /> Reset Demo
              </button>
            )}
          </div>

          <div className="relative w-full max-w-md aspect-[9/15] rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-white">
            {uploadedImage ? (
              <img
                src={uploadedImage.url}
                alt="Uploaded civic UI"
                className="w-full h-full object-contain bg-slate-100"
              />
            ) : (
              <MockCivicWireframe auditId={demoAudit.id} />
            )}

            {/* Percentage BBox Overlay Pins */}
            {allIssues.map((issue, idx) => {
              const isSelected = selectedPinId === issue.id;
              return (
                <button
                  key={issue.id}
                  onClick={() => {
                    setSelectedPinId(issue.id);
                    setActiveTab("issues");
                  }}
                  style={{
                    left: `${issue.bbox.x}%`,
                    top: `${issue.bbox.y}%`,
                    width: `${issue.bbox.width}%`,
                    height: `${issue.bbox.height}%`,
                  }}
                  className={`absolute rounded-lg border-2 transition-all cursor-pointer ${
                    isSelected
                      ? "border-teal-400 bg-teal-400/20 ring-2 ring-teal-300 z-20"
                      : "border-amber-400/80 bg-amber-400/10 hover:bg-amber-400/20 z-10"
                  }`}
                  title={issue.element}
                >
                  <span
                    className={`absolute -top-3 -left-3 w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center shadow border ${
                      SEVERITY_STYLES[issue.severity] || SEVERITY_STYLES.medium
                    }`}
                  >
                    {idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right Audit Drawer */}
        <aside className="lg:col-span-5 bg-slate-900 flex flex-col max-h-[calc(100vh-64px)]">
          {!audit ? (
            <div className="flex-1 p-6 flex flex-col items-center justify-center text-center gap-4">
              {isAuditing ? (
                <>
                  <Loader2 className="w-8 h-8 text-teal-400 animate-spin" />
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-1">
                      Auditing {uploadedImage?.name}...
                    </h3>
                    <p className="text-xs text-slate-400">
                      Checking WCAG contrast, tap targets, and generating EN + தமிழ் rewrites.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-11 h-11 rounded-2xl bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center text-indigo-300">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="max-w-sm">
                    <h3 className="text-sm font-semibold text-white mb-1">
                      Ready to Audit: {uploadedImage?.name}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Stale demo pins are hidden so they don&apos;t overlap your screenshot.
                      Add your xAI API key (BYOK) to run a live vision audit on this upload.
                    </p>
                  </div>
                  {auditError && (
                    <div className="w-full max-w-sm text-xs bg-rose-950/50 border border-rose-700/50 text-rose-200 rounded-lg p-3">
                      {auditError}
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        apiKey
                          ? runLiveAudit(uploadedImage.url, uploadedImage.name)
                          : setShowKeyModal(true)
                      }
                      className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-medium"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {apiKey ? "Run Live Audit" : "Add API Key & Audit"}
                    </button>
                    <button
                      onClick={handleResetDemo}
                      className="text-xs px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300"
                    >
                      Back to Demo
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              {/* Score Header */}
              <div className="p-4 border-b border-slate-800 grid grid-cols-3 gap-3">
                <div className="bg-slate-800/80 rounded-xl p-3">
                  <div className="text-[11px] text-slate-400">Civic Score</div>
                  <div className="text-2xl font-bold text-teal-400">
                    {audit.overall_score}
                    <span className="text-xs text-slate-400 font-normal">/100</span>
                  </div>
                </div>
                <div className="bg-slate-800/80 rounded-xl p-3">
                  <div className="text-[11px] text-slate-400">Reading Grade</div>
                  <div className="text-2xl font-bold text-amber-400">
                    {audit.reading_grade_estimate}
                  </div>
                </div>
                <div className="bg-slate-800/80 rounded-xl p-3">
                  <div className="text-[11px] text-slate-400">Flagged Issues</div>
                  <div className="text-2xl font-bold text-rose-400">
                    {allIssues.length}
                  </div>
                </div>
              </div>

              <p className="px-4 py-3 text-xs text-slate-300 border-b border-slate-800 leading-relaxed">
                {audit.summary}
              </p>

              {/* Drawer Tabs */}
              <div className="flex border-b border-slate-800 px-2 pt-2 gap-1">
                {[
                  { id: "issues", label: "Overlay Issues", icon: AlertTriangle },
                  { id: "rewrites", label: "Plain Language", icon: FileText },
                  { id: "personas", label: "Personas & Handoff", icon: Users },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 text-xs py-2.5 px-2 rounded-t-lg font-medium border-b-2 transition ${
                        activeTab === tab.id
                          ? "border-teal-400 text-teal-300 bg-slate-800/60"
                          : "border-transparent text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {activeTab === "issues" &&
                  allIssues.map((item, idx) => {
                    const isSelected = selectedPinId === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedPinId(item.id)}
                        className={`rounded-xl p-3.5 border transition cursor-pointer ${
                          isSelected
                            ? "bg-slate-800 border-teal-400 ring-1 ring-teal-400/50"
                            : "bg-slate-800/50 border-slate-700/80 hover:border-slate-600"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center border ${
                                SEVERITY_STYLES[item.severity] || SEVERITY_STYLES.medium
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <span className="text-xs font-semibold text-white">
                              {item.element}
                            </span>
                          </div>
                          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-slate-700 text-slate-200">
                            {item.criterion}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mb-2">{item.issue}</p>
                        <div className="text-xs bg-slate-900/80 rounded-lg p-2 border border-slate-700/60 text-teal-300">
                          <strong>Fix:</strong> {item.recommended_fix}
                        </div>
                        {item.estimated_contrast_ratio && (
                          <div className="text-[10px] text-slate-400 mt-2">
                            Est. contrast: {item.estimated_contrast_ratio}
                            {item.needs_dom_verification ? " • verify in DOM" : ""}
                          </div>
                        )}
                      </div>
                    );
                  })}

                {activeTab === "rewrites" &&
                  (audit.plain_language_rewrites || []).map((rw) => (
                    <div
                      key={rw.id}
                      className="rounded-xl p-3.5 border border-slate-700 bg-slate-800/60 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-white">
                          {rw.location}
                        </span>
                        {rw.preserves_legal_meaning && (
                          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-300">
                            <CheckCircle2 className="w-3 h-3" /> Legal meaning kept
                          </span>
                        )}
                      </div>
                      <div className="text-xs bg-rose-950/40 border border-rose-800/40 rounded-lg p-2 text-rose-200">
                        <div className="text-[10px] uppercase text-rose-400 font-semibold mb-0.5">
                          Original Jargon
                        </div>
                        {rw.original_text}
                      </div>
                      <div className="text-xs bg-emerald-950/40 border border-emerald-800/40 rounded-lg p-2 text-emerald-200">
                        <div className="text-[10px] uppercase text-emerald-400 font-semibold mb-0.5">
                          Plain English
                        </div>
                        {rw.rewritten_text}
                      </div>
                      {bilingual && rw.localized_rewrite && (
                        <div className="text-xs bg-indigo-950/40 border border-indigo-700/50 rounded-lg p-2 text-indigo-100">
                          <div className="text-[10px] uppercase text-indigo-300 font-semibold mb-0.5">
                            தமிழ் (Plain Tamil)
                          </div>
                          {rw.localized_rewrite}
                        </div>
                      )}
                      <p className="text-[11px] text-slate-400">{rw.why_it_helps}</p>
                    </div>
                  ))}

                {activeTab === "personas" && (
                  <>
                    <div className="space-y-2.5">
                      <div className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-teal-400" /> Inclusive Persona
                        Impact
                      </div>
                      {(audit.persona_impact || []).map((p) => (
                        <div
                          key={p.persona}
                          className="rounded-xl p-3 border border-slate-700 bg-slate-800/60"
                        >
                          <div className="text-xs font-semibold text-white mb-1">
                            {PERSONA_LABELS[p.persona] || p.persona}
                          </div>
                          <p className="text-xs text-rose-300 mb-1">
                            Blocker: {p.top_blocker}
                          </p>
                          <p className="text-xs text-teal-300">
                            Quick win: {p.quick_win}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="pt-2 space-y-2">
                      <div className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-indigo-400" /> Engineering
                        Handoff
                      </div>
                      {(audit.handoff_actions || []).map((h, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between gap-2 text-xs bg-slate-800/50 border border-slate-700/70 rounded-lg px-3 py-2"
                        >
                          <span className="text-slate-200">{h.action}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-700 text-slate-300 whitespace-nowrap">
                            {(h.owner || "").replace("_", " ")}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </aside>
      </main>

      {/* BYOK API Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-teal-400" />
                Bring Your Own Key (xAI)
              </h3>
              <button
                onClick={() => setShowKeyModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your key is stored only in this browser tab&apos;s{" "}
              <code className="text-slate-200">sessionStorage</code> and sent via the{" "}
              <code className="text-slate-200">/api/audit</code> serverless proxy to
              analyze uploaded screenshots.
            </p>
            <input
              type="password"
              defaultValue={apiKey}
              id="byok-input"
              placeholder="xai-..."
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-400"
            />
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => handleSaveKey("")}
                className="text-xs px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                Clear Key
              </button>
              <button
                onClick={() => {
                  const val = document.getElementById("byok-input")?.value || "";
                  handleSaveKey(val);
                }}
                className="text-xs px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-medium"
              >
                Save &amp; Connect
              </button>
            </div>
          </div>
        </div>
      )}

      {showExportToast && (
        <div className="fixed bottom-4 right-4 bg-emerald-600 text-white text-xs font-medium px-4 py-2.5 rounded-lg shadow-lg">
          Exported CivicLensAudit JSON spec
        </div>
      )}
    </div>
  );
}