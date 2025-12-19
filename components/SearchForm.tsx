import React, { useState } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';

interface SearchFormProps {
  onSearch: (bank: string, branch: string) => void;
  isLoading: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading }) => {
  const [bankName, setBankName] = useState('');
  const [branchName, setBranchName] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!bankName.trim()) {
      setError('Please enter a bank name.');
      return;
    }
    if (!branchName.trim()) {
      setError('Please enter a branch name or city.');
      return;
    }

    onSearch(bankName, branchName);
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-8">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Find Bank Details</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative">
            <label htmlFor="bankName" className="block text-sm font-medium text-gray-700 mb-1">
              Bank Name
            </label>
            <input
              type="text"
              id="bankName"
              className="block w-full rounded-lg border-gray-300 bg-gray-50 border focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 transition-colors outline-none"
              placeholder="e.g., HDFC Bank, SBI"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div className="relative">
            <label htmlFor="branchName" className="block text-sm font-medium text-gray-700 mb-1">
              Branch / City
            </label>
            <input
              type="text"
              id="branchName"
              className="block w-full rounded-lg border-gray-300 bg-gray-50 border focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 transition-colors outline-none"
              placeholder="e.g., Indiranagar, Mumbai Main"
              value={branchName}
              onChange={(e) => setBranchName(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>

        {error && (
          <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
             <span className="block w-1 h-1 bg-red-500 rounded-full" /> {error}
          </p>
        )}

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className={`
              inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-medium rounded-lg text-white shadow-sm
              ${isLoading 
                ? 'bg-blue-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
              }
              transition-all duration-200 w-full sm:w-auto
            `}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Searching...
              </>
            ) : (
              <>
                <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
                Search Details
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;