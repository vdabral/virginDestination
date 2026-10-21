"use client";

import React, { useState, useRef } from "react";
import {
  Upload,
  Link as LinkIcon,
  X,
  Star,
  Plus,
  Image as ImageIcon,
  Loader2,
  Trash2,
  Check,
} from "lucide-react";

interface MultiImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
  label?: string;
  helperText?: string;
  maxFiles?: number;
}

export default function MultiImageUploader({
  images,
  onChange,
  label = "Card Images (Multiple)",
  helperText = "Upload local files or paste image URLs. The first image will be used as the primary cover photo.",
  maxFiles = 20,
}: MultiImageUploaderProps) {
  const [pasteInput, setPasteInput] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Parse and add pasted URLs (supports commas, newlines, spaces)
  const handleAddPastedUrls = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!pasteInput.trim()) return;

    const urls = pasteInput
      .split(/[\n,\s]+/)
      .map((u) => u.trim())
      .filter((u) => u.startsWith("http://") || u.startsWith("https://") || u.startsWith("/"));

    if (urls.length === 0) {
      setUploadError("Please paste valid image URLs (starting with http://, https://, or /)");
      return;
    }

    const uniqueNew = urls.filter((u) => !images.includes(u));
    onChange([...images, ...uniqueNew]);
    setPasteInput("");
    setUploadError("");
  };

  // Handle local file uploads
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadError("");

    try {
      const formData = new FormData();
      for (let i = 0; i < files.length; i++) {
        formData.append("files", files[i]);
      }

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to upload files");
      }

      if (Array.isArray(data.urls) && data.urls.length > 0) {
        onChange([...images, ...data.urls]);
      }
    } catch (err: any) {
      console.error("Upload error:", err);
      setUploadError(err.message || "Failed to upload images");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleRemoveImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    onChange(updated);
  };

  const handleSetCover = (index: number) => {
    if (index === 0) return;
    const target = images[index];
    const rest = images.filter((_, i) => i !== index);
    onChange([target, ...rest]);
  };

  return (
    <div className="space-y-3">
      {/* Label & Instructions */}
      <div>
        <div className="flex items-center justify-between">
          <label className="block text-xs font-semibold text-gray-700">
            {label} ({images.length} added)
          </label>
          <span className="text-[11px] text-gray-400">Up to {maxFiles} images</span>
        </div>
        {helperText && (
          <p className="text-[11px] text-gray-500 mt-0.5">{helperText}</p>
        )}
      </div>

      {uploadError && (
        <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center justify-between">
          <span>{uploadError}</span>
          <button
            type="button"
            onClick={() => setUploadError("")}
            className="text-red-500 hover:text-red-700 ml-2"
          >
            ✕
          </button>
        </div>
      )}

      {/* Dual Inputs: Upload Files + Paste URLs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Box 1: File Upload */}
        <div className="border-2 border-dashed border-gray-200 hover:border-blue-400 bg-gray-50/60 hover:bg-blue-50/20 rounded-2xl p-4 text-center transition flex flex-col items-center justify-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
            id="multi-image-upload-input"
          />
          <button
            type="button"
            disabled={isUploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-xs rounded-xl border border-gray-300 shadow-xs transition hover:scale-[1.01] cursor-pointer disabled:opacity-50"
          >
            {isUploading ? (
              <>
                <Loader2 size={14} className="animate-spin text-blue-600" />
                <span>Uploading Files...</span>
              </>
            ) : (
              <>
                <Upload size={14} className="text-blue-600" />
                <span>Select & Upload Local Images</span>
              </>
            )}
          </button>
          <span className="text-[10px] text-gray-400">PNG, JPG, WEBP • Select multiple files</span>
        </div>

        {/* Box 2: Paste Multiple URLs */}
        <div className="border border-gray-200 bg-white rounded-2xl p-3 flex flex-col justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-700">
            <LinkIcon size={13} className="text-blue-600" />
            <span>Paste Multiple Image URLs</span>
          </div>
          <textarea
            rows={2}
            value={pasteInput}
            onChange={(e) => setPasteInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                handleAddPastedUrls();
              }
            }}
            placeholder="Paste URLs (separated by new line or comma)&#10;https://images.unsplash.com/photo-1...&#10;https://images.unsplash.com/photo-2..."
            className="w-full text-xs p-2 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 outline-hidden font-mono leading-tight resize-none"
          />
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-gray-400">Ctrl+Enter or click Add</span>
            <button
              type="button"
              onClick={handleAddPastedUrls}
              disabled={!pasteInput.trim()}
              className="inline-flex items-center gap-1 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold disabled:opacity-40 transition shadow-xs cursor-pointer"
            >
              <Plus size={13} />
              <span>Add URL(s)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Thumbnails Gallery */}
      {images.length > 0 ? (
        <div className="space-y-2 pt-1">
          <div className="text-[11px] font-semibold text-gray-600 flex items-center justify-between">
            <span>Attached Images ({images.length})</span>
            <span className="text-[10px] text-gray-400">Click star to set as primary cover</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
            {images.map((url, idx) => (
              <div
                key={idx}
                className={`group relative aspect-[4/3] rounded-xl overflow-hidden border bg-gray-100 shadow-xs transition-all ${
                  idx === 0
                    ? "ring-2 ring-blue-500 border-blue-500"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={url}
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Primary Cover Badge */}
                {idx === 0 && (
                  <div className="absolute top-1.5 left-1.5 bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-xs flex items-center gap-0.5">
                    <Star size={9} className="fill-white" />
                    <span>Cover</span>
                  </div>
                )}

                {/* Actions overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                  {idx !== 0 && (
                    <button
                      type="button"
                      onClick={() => handleSetCover(idx)}
                      title="Set as Cover Image"
                      className="p-1.5 bg-white text-gray-800 hover:text-blue-600 rounded-lg shadow-sm transition transform hover:scale-110 cursor-pointer"
                    >
                      <Star size={12} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    title="Remove Image"
                    className="p-1.5 bg-red-600 text-white hover:bg-red-700 rounded-lg shadow-sm transition transform hover:scale-110 cursor-pointer"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="border border-dashed border-gray-200 rounded-xl p-4 text-center text-gray-400 text-xs">
          No images added to this card yet.
        </div>
      )}
    </div>
  );
}
