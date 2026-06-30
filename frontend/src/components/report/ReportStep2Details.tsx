import { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import Button from '../common/Button';
import Input from '../common/Input';
import toast from 'react-hot-toast';

interface Props {
  initialData: {
    imageUrl: string;
    analysis?: any;
  };
  onSubmit: (data: any) => Promise<void>;
  onBack: () => void;
}

export default function ReportStep2Details({ initialData, onSubmit, onBack }: Props) {
  const ai = initialData.analysis || {};
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: ai.title || '',
    description: ai.description || '',
    category: ai.category || 'other',
    severity: ai.severity || 'medium',
    location_address: '', // Mock location for now
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // Mock coordinates for MVP
      await onSubmit({
        ...formData,
        image_urls: [initialData.imageUrl],
        location_lat: 40.7128,
        location_lng: -74.0060,
        ai_confidence: ai.confidence || null
      });
    } catch {
      toast.error('Failed to submit report');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card-neo bg-white p-8 sm:p-10">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter">Report Details</h2>
        <p className="mt-2 text-sm font-bold text-gray-500 uppercase tracking-widest">
          Step 2: Review and submit your report
        </p>
      </div>

      {ai.title && (
        <div className="bg-[#DBEAFE] border-2 border-blue-500 text-blue-900 p-5 rounded-xl text-sm font-bold mb-8 shadow-[4px_4px_0px_0px_rgba(59,130,246,1)]">
          <strong className="text-lg black uppercase block mb-1 tracking-wider">AI Analysis Applied!</strong> 
          We've pre-filled some details based on your photo. Please review them before submitting.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Title"
          name="title"
          required
          value={formData.title}
          onChange={handleChange}
        />

        <div className="w-full">
          <label className="block text-sm font-black text-gray-900 mb-2 uppercase tracking-wide">
            Description
          </label>
          <textarea
            name="description"
            required
            rows={4}
            className="block w-full px-4 py-3 border-2 border-gray-900 rounded-xl font-bold bg-[#FAFAF8] text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] transition-all sm:text-base"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="w-full">
            <label className="block text-sm font-black text-gray-900 mb-2 uppercase tracking-wide">
              Category
            </label>
            <select
              name="category"
              className="block w-full px-4 py-3 border-2 border-gray-900 rounded-xl font-bold bg-[#FAFAF8] text-gray-900 focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] transition-all sm:text-base cursor-pointer"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="pothole">Pothole</option>
              <option value="water_leakage">Water Leakage</option>
              <option value="streetlight">Streetlight</option>
              <option value="waste_management">Waste Management</option>
              <option value="road_damage">Road Damage</option>
              <option value="drainage">Drainage</option>
              <option value="infrastructure">Infrastructure</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="w-full">
            <label className="block text-sm font-black text-gray-900 mb-2 uppercase tracking-wide">
              Severity
            </label>
            <select
              name="severity"
              className="block w-full px-4 py-3 border-2 border-gray-900 rounded-xl font-bold bg-[#FAFAF8] text-gray-900 focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_rgba(17,24,39,1)] transition-all sm:text-base cursor-pointer"
              value={formData.severity}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
        </div>

        <Input
          label="Location (Address/Landmark)"
          name="location_address"
          value={formData.location_address}
          onChange={handleChange}
          placeholder="e.g. 123 Main St, near the park"
        />

        <div className="flex flex-col-reverse sm:flex-row justify-between pt-8 gap-4">
          <Button type="button" variant="outline" onClick={onBack} className="w-full sm:w-auto py-4 text-lg">
            Back
          </Button>
          <Button type="submit" variant="primary" isLoading={isSubmitting} className="w-full sm:w-auto py-4 text-lg px-12">
            Submit Report
          </Button>
        </div>
      </form>
    </div>
  );
}
