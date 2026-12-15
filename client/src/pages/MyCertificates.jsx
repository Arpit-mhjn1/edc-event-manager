import { useEffect, useState } from 'react';
import api from '../services/api';
import { Award, Download, Calendar, AlertCircle, X } from 'lucide-react';

const MyCertificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let active = true;
    const fetchCerts = async () => {
      try {
        const res = await api.get('/certificates/me');
        if (active) {
          setCertificates(res.data?.data?.certificates || []);
        }
      } catch (error) {
        console.error('Failed to fetch certificates', error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    fetchCerts();
    return () => {
      active = false;
    };
  }, []);

  const handleDownload = async (certId, eventTitle) => {
    setErrorMsg('');
    try {
      const res = await api.get(`/certificates/${certId}/download`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${eventTitle.replace(/[^a-z0-9]/gi, '_')}_Certificate.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      let message = error.message;
      if (error.response?.data instanceof Blob) {
        try {
          const text = await error.response.data.text();
          const json = JSON.parse(text);
          message = json.message || text;
        } catch {
          message = 'Server returned an error file';
        }
      } else if (error.response?.data?.message) {
        message = error.response.data.message;
      }
      setErrorMsg(`Failed to download certificate: ${message}`);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-display text-3xl font-bold text-gray-900 tracking-tight">My Certificates</h2>
          <p className="text-gray-500 mt-1">
            Download and verify your earned CampusSync credentials.
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-medium">
            <AlertCircle size={18} className="shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button type="button" onClick={() => setErrorMsg('')} aria-label="Dismiss error">
            <X size={16} />
          </button>
        </div>
      )}

      {certificates.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 p-12 text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-primary-50 border border-primary-200 flex items-center justify-center mb-4">
            <Award size={34} className="text-primary-600" />
          </div>
          <h3 className="font-display text-xl font-bold text-gray-900">No Certificates Yet</h3>
          <p className="text-gray-500 mt-2 max-w-md text-sm">
            Attend events and wait for the organizers to generate your certificates. They will appear here automatically once issued!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
            >
              <div className="h-36 relative bg-gradient-to-br from-dark-950 via-dark-900 to-primary-900 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-dot-grid opacity-70" />
                {cert.event_banner && (
                  <img
                    src={cert.event_banner}
                    alt={cert.event_title}
                    className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
                  />
                )}
                <div className="relative z-10 w-14 h-14 rounded-2xl bg-primary-400/20 border border-primary-400/40 backdrop-blur-sm flex items-center justify-center">
                  <Award size={30} className="text-primary-400" />
                </div>
                <span className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full bg-primary-400 text-dark-950 text-[11px] font-bold">
                  Verified ✓
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-bold text-primary-600 uppercase tracking-wider mb-1">
                  Certificate of Participation
                </p>
                <h3 className="font-display text-lg font-bold text-gray-900 leading-tight mb-2 flex-1">
                  {cert.event_title}
                </h3>

                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <Calendar size={14} className="mr-1.5 text-primary-600" />
                  Issued: {new Date(cert.issued_at).toLocaleDateString()}
                </div>

                <div className="text-xs text-gray-600 mb-5 font-mono bg-gray-100 border border-gray-200 px-2.5 py-1 rounded-lg inline-block self-start">
                  ID: {cert.certificate_code}
                </div>

                <button
                  type="button"
                  onClick={() => handleDownload(cert.id, cert.event_title)}
                  className="w-full flex items-center justify-center py-2.5 px-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors duration-200 shadow-sm"
                >
                  <Download size={18} className="mr-2" />
                  Download PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCertificates;
