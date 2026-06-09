import React, { useState, useRef } from 'react';
import API from '../../api/api';
import { Link2, Upload, ImageIcon, X, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

/**
 * ImageUploadField
 * Props:
 *  - value: current image URL string
 *  - onChange: (url: string) => void — called whenever the image URL changes
 *  - label: optional label string (default "Image")
 *  - required: boolean
 */
const ImageUploadField = ({ value, onChange, label = 'Image', required = false }) => {
  const [tab, setTab] = useState('url'); // 'url' | 'upload'
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Client-side validation
    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image file.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error('Image size must be under 10 MB.');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    setUploading(true);
    try {
      const { data } = await API.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const url = data.url || data.imageUrl || data.secure_url;
      onChange(url);
      toast.success('Image uploaded successfully!');
    } catch (err) {
      toast.error('Upload failed. Try pasting an image URL instead.');
    } finally {
      setUploading(false);
      // reset file input so the same file can be re-selected
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const clearImage = () => {
    onChange('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-3">
      {/* Label */}
      <label className="block text-sm font-semibold text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {/* Tab switcher */}
      <div className="flex border border-gray-200 rounded-xl overflow-hidden w-fit bg-gray-50">
        <button
          type="button"
          onClick={() => setTab('url')}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold transition-all ${
            tab === 'url'
              ? 'bg-primary text-white shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Link2 size={15} />
          Paste URL
        </button>
        <button
          type="button"
          onClick={() => setTab('upload')}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold transition-all ${
            tab === 'upload'
              ? 'bg-primary text-white shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Upload size={15} />
          Upload from Device
        </button>
      </div>

      {/* URL Input */}
      {tab === 'url' && (
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://example.com/image.jpg"
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
        />
      )}

      {/* File Upload */}
      {tab === 'upload' && (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg, image/webp, image/gif, image/svg+xml"
            onChange={handleFileChange}
            className="hidden"
            id="img-file-input"
          />
          <label
            htmlFor="img-file-input"
            className={`flex flex-col items-center justify-center gap-3 w-full border-2 border-dashed rounded-xl py-8 cursor-pointer transition-all ${
              uploading
                ? 'border-primary/40 bg-blue-50 pointer-events-none'
                : 'border-gray-300 bg-gray-50 hover:border-primary hover:bg-blue-50'
            }`}
          >
            {uploading ? (
              <>
                <Loader2 size={32} className="text-primary animate-spin" />
                <p className="text-sm text-primary font-semibold">Uploading…</p>
              </>
            ) : (
              <>
                <ImageIcon size={32} className="text-gray-400" />
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-600">
                    Click to browse your device
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    PNG, JPG, WEBP, GIF — max 10 MB
                  </p>
                </div>
              </>
            )}
          </label>
        </div>
      )}

      {/* Preview */}
      {value && (
        <div className="relative w-full rounded-xl overflow-hidden border border-gray-200 group">
          <img
            src={value}
            alt="Preview"
            className="w-full h-40 object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <button
            type="button"
            onClick={clearImage}
            title="Remove image"
            className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X size={14} />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-3 py-2">
            <p className="text-white text-xs truncate">{value}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUploadField;
