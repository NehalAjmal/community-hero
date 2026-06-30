import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import ReportStep1Photo from '../components/report/ReportStep1Photo';
import ReportStep2Details from '../components/report/ReportStep2Details';
import { createIssue } from '../api/issues';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

export default function ReportIssue() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [reportData, setReportData] = useState<{imageUrl: string, analysis?: any} | null>(null);

  if (!user) {
    return <Navigate to="/login" />;
  }

  const handlePhotoUploaded = (imageUrl: string, analysis?: any) => {
    setReportData({ imageUrl, analysis });
    setStep(2);
  };

  const handleSubmit = async (data: any) => {
    await createIssue(data);
    toast.success('Issue reported successfully! You earned points.');
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] pb-12">
      <Navbar />
      <main className="max-w-[800px] mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {step === 1 && (
          <ReportStep1Photo onNext={(url, analysis) => handlePhotoUploaded(url, analysis)} />
        )}
        
        {step === 2 && reportData && (
          <ReportStep2Details 
            initialData={reportData}
            onSubmit={handleSubmit}
            onBack={() => setStep(1)}
          />
        )}
      </main>
    </div>
  );
}
