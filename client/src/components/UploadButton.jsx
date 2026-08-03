import React, { useRef } from 'react';

const UploadButton = ({ onFileSelect }) => {
  const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && onFileSelect) {
      onFileSelect(file);
    }
  };

  return (
    <div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
      />
      <button
        type="button"
        onClick={handleClick}
        className="
          px-8 py-4 
          bg-gradient-to-r from-purple-700 to-purple-400 
          text-white font-bold text-lg
          rounded-full 
          shadow-[0_8px_20px_-6px_rgba(147,51,234,0.6)]
          hover:shadow-[0_12px_24px_-6px_rgba(147,51,234,0.8)]
          hover:-translate-y-0.5
          transition-all duration-300 ease-in-out
          focus:outline-none focus:ring-4 focus:ring-purple-300
        "
      >
        Select Document to Upload
      </button>
    </div>
  );
};

export default UploadButton;
