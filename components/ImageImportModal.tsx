
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, X, Loader2, Image as ImageIcon, RotateCcw, Check } from 'lucide-react';

interface ImageImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (base64Image: string) => Promise<void>;
}

export const ImageImportModal: React.FC<ImageImportModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [mode, setMode] = useState<'selection' | 'camera' | 'preview'>('selection');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    if (!isOpen) {
      stopCamera();
      setMode('selection');
      setPreviewUrl(null);
    }
  }, [isOpen]);

  const startCamera = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' },
        audio: false 
      });
      setStream(s);
      if (videoRef.current) {
        videoRef.current.srcObject = s;
      }
      setMode('camera');
    } catch (err) {
      console.error("Camera access failed", err);
      alert("Could not access camera. Please check permissions.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const captureFrame = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        setPreviewUrl(dataUrl);
        setMode('preview');
        stopCamera();
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreviewUrl(reader.result as string);
        setMode('preview');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!previewUrl) return;
    setIsLoading(true);
    try {
      const base64 = previewUrl.split(',')[1];
      await onSubmit(base64);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 font-sans">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg flex flex-col border-4 border-indigo-100 animate-in fade-in zoom-in duration-200 overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-gradient-to-r from-indigo-50 to-blue-50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-100 text-indigo-600">
                <ImageIcon size={24} strokeWidth={2.5} />
            </div>
            <div>
                <h2 className="text-xl font-extrabold text-slate-800">Image to Build</h2>
                <p className="text-xs font-bold text-indigo-400 uppercase tracking-wide">Vision Intelligence</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl bg-white/50 text-slate-400 hover:bg-white hover:text-slate-700 transition-colors"
          >
            <X size={24} strokeWidth={3} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {mode === 'selection' && (
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={startCamera}
                className="flex flex-col items-center gap-4 p-8 rounded-3xl border-4 border-dashed border-indigo-100 bg-indigo-50/30 text-indigo-600 hover:bg-indigo-50 transition-all active:scale-95"
              >
                <Camera size={48} strokeWidth={1.5} />
                <span className="font-bold">Use Camera</span>
              </button>
              <label className="flex flex-col items-center gap-4 p-8 rounded-3xl border-4 border-dashed border-slate-100 bg-slate-50/30 text-slate-600 hover:bg-slate-50 transition-all active:scale-95 cursor-pointer">
                <Upload size={48} strokeWidth={1.5} />
                <span className="font-bold">Upload Photo</span>
                <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
              </label>
            </div>
          )}

          {mode === 'camera' && (
            <div className="relative rounded-2xl overflow-hidden bg-black aspect-video">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-0 w-full flex justify-center gap-4 px-4">
                 <button 
                    onClick={() => { stopCamera(); setMode('selection'); }}
                    className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30"
                 >
                    <X size={24} />
                 </button>
                 <button 
                    onClick={captureFrame}
                    className="p-4 bg-indigo-500 rounded-full text-white shadow-xl hover:bg-indigo-600 active:scale-90 transition-all border-4 border-white/20"
                 >
                    <Camera size={28} />
                 </button>
              </div>
            </div>
          )}

          {mode === 'preview' && previewUrl && (
            <div className="flex flex-col gap-4">
              <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-slate-100">
                <img src={previewUrl} alt="Preview" className="w-full aspect-video object-cover" />
                <button 
                    onClick={() => setMode('selection')}
                    className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur text-slate-600 rounded-full shadow-md hover:bg-white"
                >
                    <RotateCcw size={16} />
                </button>
              </div>
              <button 
                onClick={handleGenerate}
                disabled={isLoading}
                className={`
                    w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-black text-white shadow-lg transition-all border-b-[6px] active:border-b-0 active:translate-y-[6px]
                    ${isLoading ? 'bg-slate-300 border-slate-400' : 'bg-indigo-500 border-indigo-700 hover:bg-indigo-600'}
                `}
              >
                {isLoading ? (
                    <>
                        <Loader2 size={24} className="animate-spin" />
                        Analyzing Image...
                    </>
                ) : (
                    <>
                        <Check size={24} strokeWidth={3} />
                        CREATE VOXEL ART
                    </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};
