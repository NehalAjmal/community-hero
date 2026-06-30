import { useState, useRef } from 'react';
import type { ChangeEvent } from 'react';
import { uploadImage } from '../../api/upload';
import Button from '../common/Button';
import toast from 'react-hot-toast';

interface Props {
  onNext: (imageUrl: string, analysis?: any) => void;
}

export default function ReportStep1Photo({ onNext }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      
      if (!selectedFile.type.startsWith('image/')) {
        toast.error('Please select an image file');
        return;
      }
      if (selectedFile.size > 5 * 1024 * 1024) {
        toast.error('Image must be less than 5MB');
        return;
      }

      setFile(selectedFile);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    try {
      const res = await uploadImage(file);
      toast.success('Image uploaded successfully!');
      onNext(res.data.url, res.data.analysis);
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to upload image');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="card-neo bg-white p-8 sm:p-10">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter">Report an Issue</h2>
        <p className="mt-2 text-sm font-bold text-gray-500 uppercase tracking-widest">
          Step 1: Upload a photo of the problem
        </p>
      </div>

      <div 
        className="border-4 border-dashed border-gray-900 rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer hover:bg-[#FBBF24] hover:border-solid hover:shadow-[4px_4px_0px_0px_rgba(17,24,39,1)] hover:-translate-y-1 transition-all group"
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
        
        {preview ? (
          <div className="relative w-full aspect-video rounded-xl border-4 border-gray-900 shadow-[4px_4px_0px_0px_rgba(17,24,39,1)] overflow-hidden bg-white">
            <img 
              src={preview} 
              alt="Preview" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
              <span className="text-white font-black text-lg uppercase tracking-wider">Click to change photo</span>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-center">
            <div className="w-20 h-20 bg-white border-4 border-gray-900 rounded-full flex items-center justify-center mx-auto shadow-[4px_4px_0px_0px_rgba(17,24,39,1)] group-hover:scale-110 transition-transform">
              <svg
                className="h-10 w-10 text-gray-900"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 48 48"
                aria-hidden="true"
              >
                <path
                  d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="text-base font-black text-gray-900 uppercase">
              <span className="text-[#3B82F6] underline decoration-4 underline-offset-4 group-hover:text-gray-900 group-hover:decoration-gray-900 transition-colors">
                Upload a file
              </span>{' '}
              or drag and drop
            </div>
            <p className="text-sm font-bold text-gray-600 uppercase">PNG, JPG up to 5MB</p>
          </div>
        )}
      </div>

      <div className="flex justify-end mt-10">
        <Button
          onClick={handleUpload}
          disabled={!file}
          isLoading={isUploading}
          variant="primary"
          className="w-full py-4 text-lg"
        >
          {isUploading ? 'Analyzing Image with AI...' : 'Continue to Step 2'}
        </Button>
      </div>
    </div>
  );
}
