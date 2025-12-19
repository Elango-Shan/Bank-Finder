import React, { useState } from 'react';
import { BankDetail } from '../types';
import { ClipboardDocumentIcon, ClipboardDocumentCheckIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/24/outline';

interface ResultCardProps {
  data: BankDetail;
}

const ResultCard: React.FC<ResultCardProps> = ({ data }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const CopyButton = ({ text, field }: { text: string; field: string }) => (
    <button
      onClick={() => copyToClipboard(text, field)}
      className="ml-2 p-1.5 rounded-md hover:bg-gray-100 text-gray-400 hover:text-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
      title={`Copy ${field}`}
    >
      {copiedField === field ? (
        <ClipboardDocumentCheckIcon className="h-5 w-5 text-green-600" />
      ) : (
        <ClipboardDocumentIcon className="h-5 w-5" />
      )}
    </button>
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="border-b border-gray-100 bg-gray-50/50 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{data.bankName}</h3>
          <p className="text-sm text-gray-500 font-medium">{data.branchName} Branch</p>
        </div>
        <div className="flex gap-2">
           <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
            {data.city}
          </span>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
        {/* Important Codes */}
        <div className="space-y-4">
          <div className="bg-blue-50/50 rounded-lg p-4 border border-blue-100">
            <p className="text-xs font-semibold text-blue-800 uppercase tracking-wide mb-1">IFSC Code</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-mono font-bold text-gray-900">{data.ifsc}</span>
              <CopyButton text={data.ifsc} field="IFSC" />
            </div>
          </div>

          <div className="bg-gray-50/50 rounded-lg p-4 border border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">MICR Code</p>
             <div className="flex items-center justify-between">
              <span className="text-xl font-mono font-medium text-gray-700">{data.micr}</span>
              {data.micr !== 'N/A' && <CopyButton text={data.micr} field="MICR" />}
            </div>
          </div>
        </div>

        {/* Address and Contact */}
        <div className="space-y-4 text-sm">
          <div className="flex items-start gap-3">
            <MapPinIcon className="h-5 w-5 text-gray-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-gray-900">Address</p>
              <p className="text-gray-600 mt-0.5 leading-relaxed">{data.address}</p>
              <p className="text-gray-500 mt-1">{data.city}, {data.state}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <PhoneIcon className="h-5 w-5 text-gray-400 shrink-0" />
            <div>
              <p className="font-medium text-gray-900">Contact</p>
              <p className="text-gray-600 mt-0.5 font-mono">{data.contact}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;