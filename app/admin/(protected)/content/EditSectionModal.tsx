"use client";

import { useState } from "react";
import Image from "next/image";
import { SectionData } from "./ContentManager";

interface EditSectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  section: SectionData | null;
  onSuccess: (updated: SectionData) => void;
}

interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export default function EditSectionModal({
  isOpen,
  onClose,
  section,
  onSuccess,
}: EditSectionModalProps) {
  if (!isOpen || !section) return null;

  return <EditSectionModalContent section={section} onClose={onClose} onSuccess={onSuccess} />;
}

function EditSectionModalContent({
  section,
  onClose,
  onSuccess,
}: {
  section: SectionData;
  onClose: () => void;
  onSuccess: (updated: SectionData) => void;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [title, setTitle] = useState(section.title || "");
  const [subtitle, setSubtitle] = useState(section.subtitle || "");
  const [isEnabled, setIsEnabled] = useState(section.isEnabled);
  const [order, setOrder] = useState(section.order.toString());

  // HERO Content
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const heroContent = (section.type === "HERO" ? section.content : {}) as any;
  const [heading, setHeading] = useState(heroContent?.heading || "");
  const [subheading, setSubheading] = useState(heroContent?.subheading || "");
  const [priceBanner, setPriceBanner] = useState(heroContent?.priceBanner || "");

  // HERO Images
  const initialImages: Array<{ url: string; alt?: string }> = Array.isArray(section.images)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? (section.images as any[]).map((img) =>
        typeof img === "string" ? { url: img, alt: "" } : { url: img?.url || "", alt: img?.alt || "" }
      )
    : [];
  const [images, setImages] = useState(initialImages);
  const [newImageUrl, setNewImageUrl] = useState("");

  // HERO CTA Buttons
  const initialCtas: Array<{ label: string; href: string; primary?: boolean }> = Array.isArray(
    section.ctaButtons
  )
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? (section.ctaButtons as any[])
    : [];
  const [ctaButtons, setCtaButtons] = useState(initialCtas);
  const [newCtaLabel, setNewCtaLabel] = useState("");
  const [newCtaHref, setNewCtaHref] = useState("");
  const [newCtaPrimary, setNewCtaPrimary] = useState(false);

  // FEATURES Content
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const featuresContent = (section.type === "FEATURES" ? section.content : {}) as any;
  const initialFeatures: FeatureItem[] = Array.isArray(featuresContent?.features)
    ? featuresContent.features
    : [];
  const [featuresList, setFeaturesList] = useState<FeatureItem[]>(initialFeatures);
  const [featureIcon, setFeatureIcon] = useState("leaf");
  const [featureTitle, setFeatureTitle] = useState("");
  const [featureDesc, setFeatureDesc] = useState("");

  // Raw JSON for other custom types
  const [rawJsonContent, setRawJsonContent] = useState(
    section.type !== "HERO" && section.type !== "FEATURES"
      ? JSON.stringify(section.content || {}, null, 2)
      : ""
  );

  // View mode tab: Editor vs Live Preview
  const [activeTab, setActiveTab] = useState<"EDITOR" | "PREVIEW">("EDITOR");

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

  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      setImages((prev) => [...prev, { url: newImageUrl.trim(), alt: "Section Image" }]);
      setNewImageUrl("");
    }
  };

  const handleRemoveImage = (idx: number) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleAddCta = () => {
    if (newCtaLabel.trim() && newCtaHref.trim()) {
      setCtaButtons((prev) => [
        ...prev,
        { label: newCtaLabel.trim(), href: newCtaHref.trim(), primary: newCtaPrimary },
      ]);
      setNewCtaLabel("");
      setNewCtaHref("");
      setNewCtaPrimary(false);
    }
  };

  const handleRemoveCta = (idx: number) => {
    setCtaButtons((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let finalContent: any = {};
      const finalImages = images;
      const finalCtas = ctaButtons;

      if (section.type === "HERO") {
        finalContent = {
          heading: heading.trim(),
          subheading: subheading.trim(),
          priceBanner: priceBanner.trim() || undefined,
        };
      } else if (section.type === "FEATURES") {
        finalContent = {
          features: featuresList,
        };
      } else {
        try {
          finalContent = rawJsonContent ? JSON.parse(rawJsonContent) : {};
        } catch {
          throw new Error("Invalid JSON in content field");
        }
      }

      const res = await fetch(`/api/admin/content/sections/${section.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim() || null,
          subtitle: subtitle.trim() || null,
          isEnabled,
          order: parseInt(order, 10) || 0,
          content: finalContent,
          images: finalImages,
          ctaButtons: finalCtas,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update section");
      }

      onSuccess(data);
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to update section");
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
            <div className={`w-10 h-10 rounded-xl text-white flex items-center justify-center font-black shadow-md ${
              section.type === "HERO" ? "bg-blue-600 shadow-blue-500/30" : "bg-emerald-600 shadow-emerald-500/30"
            }`}>
              {section.type.slice(0, 1)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-gray-950">
                  Edit Section #{section.id}
                </h2>
                <span className="px-2 py-0.5 rounded-md text-xs font-black bg-gray-200 text-gray-800">
                  {section.type}
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-0.5">
                Page: <span className="font-mono font-bold text-blue-700">/{section.page.slug}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-gray-200/80 p-0.5 rounded-lg text-xs font-bold text-gray-700">
              <button
                type="button"
                onClick={() => setActiveTab("EDITOR")}
                className={`px-3 py-1.5 rounded-md transition ${
                  activeTab === "EDITOR"
                    ? "bg-white text-gray-950 shadow-xs"
                    : "text-gray-600 hover:text-gray-950"
                }`}
              >
                Editor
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

          {activeTab === "EDITOR" ? (
            <form id="editSectionForm" onSubmit={handleSubmit} className="space-y-6">
              {/* Internal Title & Order */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                    Section Title (Internal or Public)
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Main Home Hero or Why Choose Us"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm font-bold text-gray-950 placeholder:text-gray-400 bg-white shadow-xs focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={order}
                    onChange={(e) => setOrder(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm font-bold text-gray-950 placeholder:text-gray-400 bg-white shadow-xs focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                  Subtitle (Optional)
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="e.g. Discover our unique values..."
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm font-bold text-gray-950 placeholder:text-gray-400 bg-white shadow-xs focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                />
              </div>

              {/* HERO SPECIFIC FIELDS */}
              {section.type === "HERO" && (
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

                  <div>
                    <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                      Price Badge / Banner
                    </label>
                    <input
                      type="text"
                      value={priceBanner}
                      onChange={(e) => setPriceBanner(e.target.value)}
                      placeholder="₹1499 / day"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm font-semibold text-gray-950 placeholder:text-gray-400 bg-white shadow-xs focus:ring-4 focus:ring-blue-100 focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  {/* Background Images */}
                  <div>
                    <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                      Background Images
                    </label>
                    <div className="space-y-2 mb-3">
                      {images.map((img, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-12 h-9 rounded-lg bg-gray-100 border border-gray-300 overflow-hidden flex-shrink-0 relative">
                            {img.url ? (
                              <Image
                                src={img.url}
                                alt=""
                                fill
                                sizes="48px"
                                className="object-cover"
                                unoptimized
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400">
                                -
                              </div>
                            )}
                          </div>
                          <input
                            type="url"
                            value={img.url}
                            onChange={(e) => {
                              const updated = [...images];
                              updated[i] = { ...updated[i], url: e.target.value };
                              setImages(updated);
                            }}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-xl text-xs font-mono font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(i)}
                            className="text-red-500 hover:text-red-700 text-xs px-2.5 py-1.5 font-bold hover:bg-red-50 rounded-lg transition"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={newImageUrl}
                        onChange={(e) => setNewImageUrl(e.target.value)}
                        placeholder="Add background image URL..."
                        className="flex-1 px-3.5 py-2 border border-gray-300 rounded-xl text-xs font-mono font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddImage}
                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-950 text-xs font-bold rounded-xl transition"
                      >
                        + Add Image
                      </button>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div>
                    <label className="block text-xs font-black text-gray-950 uppercase tracking-wider mb-2">
                      Call-to-Action Buttons
                    </label>
                    <div className="space-y-2 mb-3">
                      {ctaButtons.map((btn, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-xl border border-gray-200 text-xs"
                        >
                          <span className="font-bold text-gray-950">{btn.label}</span>
                          <span className="text-gray-500 font-mono">({btn.href})</span>
                          {btn.primary && (
                            <span className="bg-blue-100 text-blue-800 text-[10px] px-2 py-0.5 rounded-full font-bold">
                              Primary
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => handleRemoveCta(i)}
                            className="ml-auto text-red-500 hover:text-red-700 text-xs px-2 font-bold"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={newCtaLabel}
                        onChange={(e) => setNewCtaLabel(e.target.value)}
                        placeholder="Label (e.g. Book Now)"
                        className="px-3.5 py-2 border border-gray-300 rounded-xl text-xs font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={newCtaHref}
                        onChange={(e) => setNewCtaHref(e.target.value)}
                        placeholder="Link (e.g. /booking)"
                        className="px-3.5 py-2 border border-gray-300 rounded-xl text-xs font-mono font-bold text-gray-950 placeholder:text-gray-400 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                      <div className="flex items-center gap-2">
                        <label className="text-xs text-gray-900 font-bold flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={newCtaPrimary}
                            onChange={(e) => setNewCtaPrimary(e.target.checked)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          Primary
                        </label>
                        <button
                          type="button"
                          onClick={handleAddCta}
                          className="ml-auto px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-950 text-xs font-bold rounded-xl transition"
                        >
                          + Add CTA
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* FEATURES SPECIFIC FIELDS */}
              {section.type === "FEATURES" && (
                <div className="space-y-5 border-t border-gray-200 pt-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                    <h3 className="font-black text-gray-950 text-sm">
                      Features List Configuration
                    </h3>
                  </div>

                  <div className="space-y-2.5 mb-3">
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
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Add New Feature Item */}
                  <div className="bg-gray-50/90 p-4 rounded-2xl border border-gray-200 space-y-3">
                    <div className="text-xs font-black text-gray-950 uppercase tracking-wider">
                      Add Feature Item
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
                        <option value="star" className="text-gray-950">star (Premium)</option>
                        <option value="compass" className="text-gray-950">compass (Adventure)</option>
                        <option value="heart" className="text-gray-950">heart (Care)</option>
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
                        + Add Feature
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* RAW JSON CONTENT FOR OTHER TYPES */}
              {section.type !== "HERO" && section.type !== "FEATURES" && (
                <div className="space-y-2 border-t border-gray-200 pt-5">
                  <label className="block text-xs font-black text-gray-950 uppercase tracking-wider">
                    Content (JSON)
                  </label>
                  <textarea
                    rows={6}
                    value={rawJsonContent}
                    onChange={(e) => setRawJsonContent(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-xs font-mono font-bold text-gray-950 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              )}

              {/* Status Toggle */}
              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="editIsActive"
                  checked={isEnabled}
                  onChange={(e) => setIsEnabled(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="editIsActive" className="text-sm font-bold text-gray-950 cursor-pointer">
                  Active / Visible on Live Site
                </label>
              </div>
            </form>
          ) : (
            /* LIVE PREVIEW TAB */
            <div className="space-y-4">
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs font-bold text-blue-900 flex items-center justify-between">
                <span>Real-Time Live Preview of Section Output</span>
                <span className="font-mono text-[10px] bg-white px-2 py-0.5 rounded border border-blue-200">
                  Page: /{section.page.slug}
                </span>
              </div>

              {section.type === "HERO" ? (
                <div className="relative rounded-2xl overflow-hidden min-h-[300px] flex items-center justify-center p-8 text-center text-white bg-gray-900 shadow-xl border border-gray-800">
                  {images[0]?.url ? (
                    <Image
                      src={images[0].url}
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
                    {ctaButtons.length > 0 && (
                      <div className="pt-2 flex justify-center gap-2">
                        {ctaButtons.map((btn, i) => (
                          <span
                            key={i}
                            className={`inline-block px-6 py-2.5 rounded-xl font-black text-xs ${
                              btn.primary
                                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/40"
                                : "bg-white/20 backdrop-blur-md text-white border border-white/30"
                            }`}
                          >
                            {btn.label}
                          </span>
                        ))}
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
            form="editSectionForm"
            disabled={loading}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-black shadow-md shadow-blue-600/25 transition disabled:opacity-50 flex items-center gap-2"
          >
            {loading && (
              <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
            )}
            {loading ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
