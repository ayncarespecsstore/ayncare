import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import {
  Image as ImageIcon,
  Upload,
  Link as LinkIcon,
  RotateCcw,
  Save,
  CheckCircle2,
  AlertCircle,
  Smartphone,
  Monitor,
  Loader2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react';
import { CATALOG_API } from '../config/api';

const DEFAULT_POPUP_IMAGE = '/assets/images/ayn_atelier_popup.jpg';
const MAX_DIMENSION = 960;

/**
 * Resize and compress an uploaded image file to a JPEG data URL
 * so multiple slides stay lightweight and fast to load.
 */
function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error(`Invalid image: ${file.name}`));
      img.onload = () => {
        let { width, height } = img;
        if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
          if (width >= height) {
            height = Math.round((height * MAX_DIMENSION) / width);
            width = MAX_DIMENSION;
          } else {
            width = Math.round((width * MAX_DIMENSION) / height);
            height = MAX_DIMENSION;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function normalizeImages(data) {
  if (Array.isArray(data?.popupImages) && data.popupImages.length > 0) {
    return data.popupImages.filter(Boolean);
  }
  if (data?.popupImage) {
    return [data.popupImage];
  }
  return [DEFAULT_POPUP_IMAGE];
}

export default function PopupSettingsPage({ isDarkMode }) {
  const [popupImages, setPopupImages] = useState([DEFAULT_POPUP_IMAGE]);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [urlInput, setUrlInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    let active = true;
    const loadCurrentPopup = async () => {
      try {
        const res = await axios.get(CATALOG_API);
        if (active) {
          setPopupImages(normalizeImages(res.data));
          setPreviewIndex(0);
        }
      } catch {
        if (active) {
          setStatus({ type: 'error', text: 'Could not load current popup images from server.' });
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadCurrentPopup();
    return () => {
      active = false;
    };
  }, []);

  // Auto-slide live preview when multiple images are present
  useEffect(() => {
    if (popupImages.length <= 1) return undefined;
    const timer = setInterval(() => {
      setPreviewIndex((prev) => (prev + 1) % popupImages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [popupImages.length]);

  useEffect(() => {
    if (previewIndex >= popupImages.length) {
      setPreviewIndex(Math.max(0, popupImages.length - 1));
    }
  }, [popupImages.length, previewIndex]);

  const handleFilesChange = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const imageFiles = files.filter((f) => f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      setStatus({ type: 'error', text: 'Please select valid image files (JPG, PNG, WEBP).' });
      e.target.value = '';
      return;
    }

    setStatus(null);
    try {
      const compressedList = await Promise.all(imageFiles.map(compressImageFile));
      setPopupImages((prev) => {
        // If only the untouched default image is present, replace or append? Keep existing unless user removes, or append cleanly
        const next = [...prev, ...compressedList];
        setPreviewIndex(next.length - compressedList.length);
        return next;
      });
      setStatus({
        type: 'success',
        text: `${compressedList.length} image(s) added. Click "Save Popup Images" to publish live.`,
      });
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Failed to process selected images.' });
    } finally {
      e.target.value = '';
    }
  };

  const handleAddUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setPopupImages((prev) => {
      const next = [...prev, trimmed];
      setPreviewIndex(next.length - 1);
      return next;
    });
    setUrlInput('');
    setStatus({ type: 'success', text: 'Image URL added. Click "Save Popup Images" to publish live.' });
  };

  const handleRemoveImage = (indexToRemove) => {
    setPopupImages((prev) => {
      if (prev.length <= 1) {
        return [DEFAULT_POPUP_IMAGE];
      }
      return prev.filter((_, idx) => idx !== indexToRemove);
    });
  };

  const handleMoveImage = (index, direction) => {
    const targetIndex = index + direction;
    setPopupImages((prev) => {
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;
      const copy = [...prev];
      [copy[index], copy[targetIndex]] = [copy[targetIndex], copy[index]];
      return copy;
    });
    setPreviewIndex(targetIndex);
  };

  const persistPopupImages = async (targetList, successMessage) => {
    const cleanList = targetList.length > 0 ? targetList : [DEFAULT_POPUP_IMAGE];
    setSaving(true);
    setStatus(null);
    try {
      const res = await axios.put(CATALOG_API, {
        popupImages: cleanList,
        popupImage: cleanList[0],
      });
      const savedList = normalizeImages(res.data);
      setPopupImages(savedList);
      try {
        localStorage.setItem('optics_popup_images', JSON.stringify(savedList));
        localStorage.setItem('optics_popup_image', savedList[0]);
      } catch {}
      setStatus({ type: 'success', text: successMessage });
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to save popup images. Please try again.';
      setStatus({ type: 'error', text: msg });
    } finally {
      setSaving(false);
    }
  };

  const handleSave = () => {
    persistPopupImages(
      popupImages,
      `Saved ${popupImages.length} popup slide(s)! The website popup will now slide through them.`
    );
  };

  const handleResetDefault = () => {
    setPreviewIndex(0);
    persistPopupImages([DEFAULT_POPUP_IMAGE], 'Popup images reset to default poster.');
  };

  const cardBg = isDarkMode
    ? 'bg-[#0a1d3b]/90 border-[#1e3a6d] text-slate-100'
    : 'bg-white border-slate-200 text-slate-900 shadow-sm';
  const mutedText = isDarkMode ? 'text-slate-400' : 'text-slate-500';
  const inputStyle = isDarkMode
    ? 'bg-[#06142b] border-[#1e3a6d] text-slate-100 placeholder:text-slate-500 focus:border-[#D4AF37]'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-[#0B2D5B]';

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className={`rounded-2xl border p-5 sm:p-6 ${cardBg}`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0B2D5B] to-[#1a498a] text-[#D4AF37] flex items-center justify-center shadow-md shrink-0">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold tracking-tight">
                Landing Popup Banner Slides
              </h1>
              <p className={`text-xs sm:text-sm ${mutedText}`}>
                Add one or more images. When multiple images are added, they automatically slide inside the website popup.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleResetDefault}
              disabled={saving || loading}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer disabled:opacity-50 ${
                isDarkMode
                  ? 'border-slate-600 text-slate-200 hover:bg-slate-800'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Default</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving || loading}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0B2D5B] to-[#143e77] text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-extrabold shadow-md hover:brightness-110 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              <span>{saving ? 'Saving...' : `Save Popup Images (${popupImages.length})`}</span>
            </button>
          </div>
        </div>

        {status && (
          <div
            className={`mt-4 flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
              status.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-500'
            }`}
          >
            {status.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{status.text}</span>
          </div>
        )}
      </div>

      {/* Main Content: Controls + Live Sliding Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Upload, URL & Slide List */}
        <div className={`lg:col-span-6 rounded-2xl border p-5 sm:p-6 space-y-5 ${cardBg}`}>
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-wider mb-1">
              1. Add Multiple Images
            </h2>
            <p className={`text-xs mb-3 ${mutedText}`}>
              Select one or multiple poster/offer images (JPG, PNG, WEBP).
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFilesChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`w-full flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-5 transition-all cursor-pointer ${
                isDarkMode
                  ? 'border-[#1e3a6d] hover:border-[#D4AF37]/60 bg-[#06142b]/60'
                  : 'border-slate-300 hover:border-[#0B2D5B] bg-slate-50/70'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-[#0B2D5B]/10 dark:bg-[#D4AF37]/15 flex items-center justify-center text-[#0B2D5B] dark:text-[#D4AF37]">
                <Upload className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold">Click to Choose Images (Multi-select supported)</span>
              <span className={`text-[11px] ${mutedText}`}>
                Automatically optimized for fast mobile &amp; desktop sliding
              </span>
            </button>
          </div>

          <div className="border-t border-slate-200/20 pt-4">
            <h2 className="text-sm font-extrabold uppercase tracking-wider mb-1">
              2. Or Add by Image URL
            </h2>
            <div className="flex gap-2 mt-2">
              <div className="relative flex-1">
                <LinkIcon className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${mutedText}`} />
                <input
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddUrl()}
                  placeholder="https://example.com/poster.jpg"
                  className={`w-full h-10 pl-8 pr-3 rounded-xl border text-xs outline-none transition-all ${inputStyle}`}
                />
              </div>
              <button
                type="button"
                onClick={handleAddUrl}
                className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-xl bg-[#0B2D5B] text-white text-xs font-bold hover:bg-[#143e77] transition-all cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>

          {/* Added Slides Grid */}
          <div className="border-t border-slate-200/20 pt-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider">
                Active Slides ({popupImages.length})
              </h2>
              <span className={`text-[11px] ${mutedText}`}>
                Reorder or remove slides
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[300px] overflow-y-auto pr-1">
              {popupImages.map((imgSrc, idx) => {
                const isActive = idx === previewIndex;
                return (
                  <div
                    key={`${idx}-${imgSrc.slice(0, 32)}`}
                    onClick={() => setPreviewIndex(idx)}
                    className={`group relative rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/30'
                        : isDarkMode
                          ? 'border-[#1e3a6d] hover:border-slate-500'
                          : 'border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <div className="aspect-[3/4] bg-[#070e1b]/80 flex items-center justify-center overflow-hidden">
                      <img
                        src={imgSrc}
                        alt={`Slide ${idx + 1}`}
                        onError={(e) => {
                          e.currentTarget.src = DEFAULT_POPUP_IMAGE;
                        }}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-bold">
                      #{idx + 1}
                    </span>

                    <div
                      className="absolute bottom-1.5 inset-x-1.5 flex items-center justify-between gap-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleMoveImage(idx, -1)}
                          disabled={idx === 0}
                          title="Move earlier"
                          className="w-6 h-6 rounded-md bg-black/75 text-white flex items-center justify-center disabled:opacity-30 hover:bg-black cursor-pointer"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveImage(idx, 1)}
                          disabled={idx === popupImages.length - 1}
                          title="Move later"
                          className="w-6 h-6 rounded-md bg-black/75 text-white flex items-center justify-center disabled:opacity-30 hover:bg-black cursor-pointer"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        title="Remove slide"
                        className="w-6 h-6 rounded-md bg-rose-600/90 text-white flex items-center justify-center hover:bg-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Sliding Preview */}
        <div className={`lg:col-span-6 rounded-2xl border p-5 sm:p-6 ${cardBg}`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-extrabold uppercase tracking-wider">
              Live Sliding Preview
            </h2>
            <div className={`flex items-center gap-3 text-xs ${mutedText}`}>
              <span className="inline-flex items-center gap-1">
                <Smartphone className="w-3.5 h-3.5" /> Mobile
              </span>
              <span className="inline-flex items-center gap-1">
                <Monitor className="w-3.5 h-3.5" /> Desktop
              </span>
            </div>
          </div>

          {loading ? (
            <div className="h-80 flex items-center justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-[#D4AF37]" />
            </div>
          ) : (
            <div className="rounded-2xl bg-[#070e1b]/90 p-6 flex flex-col items-center justify-center min-h-[380px]">
              <div className="relative w-full max-w-[280px] rounded-2xl overflow-hidden border-2 border-white/90 shadow-2xl bg-[#d6effe]">
                <span className="absolute right-2.5 top-2.5 z-20 w-7 h-7 rounded-full bg-white/95 text-slate-700 flex items-center justify-center text-xs font-bold shadow">
                  ✕
                </span>

                <img
                  src={popupImages[previewIndex] || DEFAULT_POPUP_IMAGE}
                  alt={`Popup Banner Preview ${previewIndex + 1}`}
                  onError={(e) => {
                    e.currentTarget.src = DEFAULT_POPUP_IMAGE;
                  }}
                  className="w-full h-auto max-h-[360px] object-contain block transition-all duration-500"
                />

                {popupImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewIndex((prev) => (prev - 1 + popupImages.length) % popupImages.length)
                      }
                      className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-white/85 text-slate-800 flex items-center justify-center shadow hover:bg-white cursor-pointer"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewIndex((prev) => (prev + 1) % popupImages.length)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-white/85 text-slate-800 flex items-center justify-center shadow hover:bg-white cursor-pointer"
                      aria-label="Next slide"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <div className="absolute bottom-2.5 inset-x-0 z-20 flex items-center justify-center gap-1.5">
                      {popupImages.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setPreviewIndex(idx)}
                          aria-label={`Go to slide ${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            idx === previewIndex ? 'w-5 bg-[#0b1a30]' : 'w-1.5 bg-[#0b1a30]/35'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {popupImages.length > 1 && (
                <p className="mt-3 text-[11px] text-sky-200/80">
                  Auto-sliding every 3.5 seconds ({previewIndex + 1} / {popupImages.length})
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
