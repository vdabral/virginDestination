"use client";

import { useState } from "react";
import Image from "next/image";
import { PageData, SectionData } from "./ContentManager";

interface AddSectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  pages: PageData[];
  onSuccess: (newSection: SectionData) => void;
}

interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export default function AddSectionModal({
  isOpen,
  onClose,
  pages,
  onSuccess,
}: AddSectionModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [pageId, setPageId] = useState(pages[0]?.id || "");
  const [type, setType] = useState<"HERO" | "FEATURES">("HERO");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");

  // HERO specific fields
  const [heading, setHeading] = useState("Welcome to The Offbeat Himalayas");
  const [subheading, setSubheading] = useState("Experience raw untouched nature in the Himalayan foothills.");
  const [priceBanner, setPriceBanner] = useState("₹1499 / day");
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1542314831-c6a4d14effd5?auto=format&fit=crop&q=80");
  const [ctaLabel, setCtaLabel] = useState("Book Now");
  const [ctaHref, setCtaHref] = useState("/booking");

  // FEATURES specific fields
  const [featuresList, setFeaturesList] = useState<FeatureItem[]>([
    { icon: "leaf", title: "Eco-friendly", description: "Zero-footprint environmental policies." },
    { icon: "shield", title: "Safety First", description: "Certified guides and top-grade gear." },
    { icon: "sparkle", title: "Unmatched Hospitality", description: "Authentic Himalayan comfort." },
  ]);
  const [featureIcon, setFeatureIcon] = useState("leaf");
  const [featureTitle, setFeatureTitle] = useState("");
  const [featureDesc, setFeatureDesc] = useState("");

  // Tab: Builder vs Live Preview
  const [activeTab, setActiveTab] = useState<"BUILDER" | "PREVIEW">("BUILDER");

  if (!isOpen) return null;

  const handleAddFeature = () => {
    if (featureTitle.trim() && featureDesc.trim()) {
      setFeaturesList((prev) => [
        ...prev,
        { icon: featureIcon, title: featureTitle.trim(), description: featureDesc.trim() },
      ]);
      setFeatureTitle("");
      setFeatureDesc("");
    }
  };

  const handleRemoveFeature = (idx: number) => {
    setFeaturesList((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let content: any = {};
      let images: Array<{ url: string; alt?: string }> = [];
      let ctaButtons: Array<{ label: string; href: string; primary?: boolean }> = [];

      if (type === "HERO") {
        content = {
          heading: heading.trim(),
          subheading: subheading.trim(),
          priceBanner: priceBanner.trim() || undefined,
        };

        if (imageUrl.trim()) {
          images = [{ url: imageUrl.trim(), alt: "Hero Background" }];
        }

        if (ctaLabel.trim() && ctaHref.trim()) {
          ctaButtons = [{ label: ctaLabel.trim(), href: ctaHref.trim(), primary: true }];
        }
      } else if (type === "FEATURES") {
        content = {
          features: featuresList,
        };
      }

      const res = await fetch("/api/admin/content/sections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageId: parseInt(pageId.toString(), 10),
          type,
          title: title.trim() || `${type} Section`,
          subtitle: subtitle.trim() || null,
          content,
          images,
          ctaButtons,
          isEnabled: true,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to create section");
      }

      onSuccess(data);
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150 border border-gray-100">
        {/* Modal Header */}
        <div className="p-6 border-b border-gray-200 bg-gray-50/70 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/30">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-black text-gray-950">Add New Content Section</h2>
              <p className="text-xs text-gray-600 mt-0.5">
                Design and position dynamic interactive sections across your website.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Switcher: Builder vs Live Preview */}
            <div className="flex bg-gray-200/80 p-0.5 rounded-lg text-xs font-bold text-gray-700">
              <button
                type="button"
                onClick={() => setActiveTab("BUILDER")}
                className={`px-3 py-1.5 rounded-md transition ${
                  activeTab === "BUILDER"
                    ? "bg-white text-gray-950 shadow-xs"
                    : "text-gray-600 hover:text-gray-950"
                }`}
              >
                Builder
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("PREVIEW")}
                className={`px-3 py-1.5 rounded-md transition flex items-center gap-1.5 ${
                  activeTab === "PREVIEW"
                    ? "bg-white text-blue-700 shadow-xs"
                    : "text-gray-600 hover:text-gray-950"
                }`}
              >
                <span>Live Preview</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </button>
            </div>

            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-700 rounded-lg p-2 hover:bg-gray-200/60 transition ml-2"
              title="Close modal"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {error && (
            <div className="mb-5 p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm font-semibold flex items-center gap-2">
              <span className="text-red-500">⚠</span>
              <span>{error}</span>
            </div>
          )}

          {activeTab === "BUILDER" ? (
            <form id="addSectionForm" onSubmit={handleSubmit} className="space-y-6">
              {/* Target Page & Type Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                    Target Page *
                  </label>
                  <select
                    required
                    value={pageId}
                    onChange={(e) => setPageId(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm font-bold text-gray-950 bg-white shadow-xs focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  >
                    {pages.map((p) => (
                      <option key={p.id} value={p.id} className="text-gray-950 bg-white py-1">
                        /{p.slug}
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] text-gray-600 mt-1">Select which page this section will appear on.</p>
                </div>

                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                    Section Type *
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setType("HERO")}
                      className={`p-2.5 rounded-xl border text-left transition flex items-center gap-2.5 ${
                        type === "HERO"
                          ? "border-blue-600 bg-blue-50/70 text-blue-900 shadow-xs ring-2 ring-blue-500/20"
                          : "border-gray-200 bg-white hover:bg-gray-50 text-gray-800"
                      }`}
                    >
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                        type === "HERO" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"
                      }`}>
                        H
                      </div>
                      <div>
                        <div className="text-xs font-black text-gray-950">HERO Banner</div>
                        <div className="text-[10px] text-gray-600">Headline & CTA</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setType("FEATURES")}
                      className={`p-2.5 rounded-xl border text-left transition flex items-center gap-2.5 ${
                        type === "FEATURES"
                          ? "border-emerald-600 bg-emerald-50/70 text-emerald-900 shadow-xs ring-2 ring-emerald-500/20"
                          : "border-gray-200 bg-white hover:bg-gray-50 text-gray-800"
                      }`}
                    >
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                        type === "FEATURES" ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-600"
                      }`}>
                        F
                      </div>
                      <div>
                        <div className="text-xs font-black text-gray-950">FEATURES</div>
                        <div className="text-[10px] text-gray-600">Icons & Highlights</div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Title & Subtitle */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                    Internal Section Title (Optional)
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Main Home Hero or Why Choose Us"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm font-semibold text-gray-950 placeholder:text-gray-400 bg-white shadow-xs focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  />
                  <p className="text-[11px] text-gray-600 mt-1">Used for identifying sections in this admin table.</p>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                    Public Subtitle / Caption (Optional)
                  </label>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="e.g. Discover our unique values..."
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm font-semibold text-gray-950 placeholder:text-gray-400 bg-white shadow-xs focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  />
                  <p className="text-[11px] text-gray-600 mt-1">Displayed directly underneath the section headline.</p>
                </div>
              </div>

              {/* HERO TYPE CONTENT */}
              {type === "HERO" && (
                <div className="space-y-5 border-t border-gray-200 pt-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                    <h3 className="font-black text-gray-950 text-sm">
                      Hero Banner Configuration
                    </h3>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                      Main Heading *
                    </label>
                    <input
                      type="text"
                      required
                      value={heading}
                      onChange={(e) => setHeading(e.target.value)}
                      placeholder="Welcome to The Offbeat Himalayas"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-base font-bold text-gray-950 placeholder:text-gray-400 bg-white shadow-xs focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                      Subheading / Body *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={subheading}
                      onChange={(e) => setSubheading(e.target.value)}
                      placeholder="Experience raw untouched nature in the Himalayan foothills."
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm font-semibold text-gray-950 placeholder:text-gray-400 bg-white shadow-xs focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                        Price Badge / Pill Text (Optional)
                      </label>
                      <input
                        type="text"
                        value={priceBanner}
                        onChange={(e) => setPriceBanner(e.target.value)}
                        placeholder="₹1499 / day"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm font-semibold text-gray-950 placeholder:text-gray-400 bg-white shadow-xs focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                        Background Image URL
                      </label>
                      <input
                        type="url"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-xs font-mono font-semibold text-gray-950 placeholder:text-gray-400 bg-white shadow-xs focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-gray-50/70 p-4 rounded-xl border border-gray-200">
                    <div>
                      <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                        Call-To-Action (CTA) Button Label
                      </label>
                      <input
                        type="text"
                        value={ctaLabel}
                        onChange={(e) => setCtaLabel(e.target.value)}
                        placeholder="Book Now"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm font-bold text-gray-950 placeholder:text-gray-400 bg-white shadow-xs focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                        CTA Destination Link
                      </label>
                      <input
                        type="text"
                        value={ctaHref}
                        onChange={(e) => setCtaHref(e.target.value)}
                        placeholder="/booking"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm font-mono font-bold text-gray-950 placeholder:text-gray-400 bg-white shadow-xs focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* FEATURES TYPE CONTENT */}
              {type === "FEATURES" && (
                <div className="space-y-5 border-t border-gray-200 pt-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                    <h3 className="font-black text-gray-950 text-sm">
                      Features & Value Propositions
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    {featuresList.map((f, i) => (
                      <div
                        key={i}
                        className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl flex items-start gap-3 shadow-2xs"
                      >
                        <span className="px-2.5 py-1 bg-white border border-gray-300 rounded-lg text-xs font-mono font-black text-emerald-800 shadow-2xs">
                          {f.icon}
                        </span>
                        <div className="flex-1">
                          <div className="text-sm font-black text-gray-950">{f.title}</div>
                          <div className="text-xs font-medium text-gray-700 mt-0.5">{f.description}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveFeature(i)}
                          className="text-red-500 hover:text-red-700 text-xs px-2 py-1 font-bold rounded hover:bg-red-50 transition"
                          title="Remove feature"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Add New Feature Item */}
                  <div className="bg-gray-50/90 p-4 rounded-2xl border border-gray-200 space-y-3">
                    <div className="text-xs font-black text-gray-950 uppercase tracking-wider">
                      Add A New Feature Highlight
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <select
                        value={featureIcon}
                        onChange={(e) => setFeatureIcon(e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-xl text-xs font-bold text-gray-950 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      >
                        <option value="leaf" className="text-gray-950">leaf (Eco-friendly)</option>
                        <option value="shield" className="text-gray-950">shield (Safety First)</option>
                        <option value="sparkle" className="text-gray-950">sparkle (Hospitality)</option>
                        <option value="star" className="text-gray-950">star (Premium Stays)</option>
                        <option value="compass" className="text-gray-950">compass (Adventure)</option>
                        <option value="heart" className="text-gray-950">heart (Care & Comfort)</option>
                      </select>
                      <input
                        type="text"
                        value={featureTitle}
                        onChange={(e) => setFeatureTitle(e.target.value)}
                        placeholder="Feature Title (e.g. Eco-friendly)"
                        className="md:col-span-2 px-3.5 py-2 border border-gray-300 rounded-xl text-xs font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <textarea
                        rows={2}
                        value={featureDesc}
                        onChange={(e) => setFeatureDesc(e.target.value)}
                        placeholder="Short description of this feature..."
                        className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-xs font-semibold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleAddFeature}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition"
                      >
                        + Add To Features List
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </form>
          ) : (
            /* LIVE PREVIEW TAB */
            <div className="space-y-4">
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs font-bold text-blue-900 flex items-center justify-between">
                <span>Real-Time Live Preview of Section Output</span>
                <span className="font-mono text-[10px] bg-white px-2 py-0.5 rounded border border-blue-200">
                  Target: /{pages.find((p) => p.id === parseInt(pageId.toString(), 10))?.slug || "home"}
                </span>
              </div>

              {type === "HERO" ? (
                <div className="relative rounded-2xl overflow-hidden min-h-[300px] flex items-center justify-center p-8 text-center text-white bg-gray-900 shadow-xl border border-gray-800">
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt="Preview"
                      fill
                      className="object-cover opacity-40"
                      unoptimized
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-indigo-950 opacity-80" />
                  )}
                  <div className="relative z-10 max-w-xl mx-auto space-y-3">
                    {priceBanner && (
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-black bg-amber-400 text-gray-950 shadow-md">
                        {priceBanner}
                      </span>
                    )}
                    <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white drop-shadow-sm">
                      {heading || "Your Heading Appears Here"}
                    </h1>
                    <p className="text-xs md:text-sm text-gray-200 leading-relaxed max-w-md mx-auto">
                      {subheading || "Your subheading text will look like this."}
                    </p>
                    {ctaLabel && (
                      <div className="pt-2">
                        <span className="inline-block px-6 py-2.5 rounded-xl font-black text-xs bg-blue-600 text-white shadow-lg shadow-blue-600/40">
                          {ctaLabel}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl p-6 bg-gray-50 border border-gray-200 space-y-4">
                  <div className="text-center max-w-md mx-auto">
                    <h2 className="text-xl font-black text-gray-950">{title || "Why Choose Us"}</h2>
                    {subtitle && <p className="text-xs text-gray-600 mt-1">{subtitle}</p>}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                    {featuresList.map((f, i) => (
                      <div key={i} className="p-4 rounded-xl bg-white border border-gray-200 shadow-xs text-center space-y-1.5">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 font-mono text-xs font-bold flex items-center justify-center mx-auto">
                          {f.icon.slice(0, 2)}
                        </div>
                        <h4 className="text-xs font-black text-gray-950">{f.title}</h4>
                        <p className="text-[11px] text-gray-600">{f.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-5 border-t border-gray-200 bg-gray-50 flex justify-between items-center">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 border border-gray-300 rounded-xl text-gray-800 text-sm font-bold hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="addSectionForm"
            disabled={loading}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-black shadow-md shadow-blue-600/25 transition disabled:opacity-50 flex items-center gap-2"
          >
            {loading && (
              <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
            )}
            {loading ? "Creating Section..." : "Create Section"}
          </button>
        </div>
      </div>
    </div>
  );
}
