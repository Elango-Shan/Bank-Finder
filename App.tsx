import React, { useState } from 'react';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import ResultCard from './components/ResultCard';
import { findBankDetails } from './services/geminiService';
import { BankDetail, SearchStatus } from './types';
import { ExclamationTriangleIcon, SparklesIcon } from '@heroicons/react/24/outline';

const App: React.FC = () => {
  const [results, setResults] = useState<BankDetail[]>([]);
  const [status, setStatus] = useState<SearchStatus>(SearchStatus.IDLE);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSearch = async (bankName: string, branchName: string) => {
    setStatus(SearchStatus.LOADING);
    setResults([]);
    setErrorMessage('');

    try {
      const data = await findBankDetails(bankName, branchName);
      if (data && data.length > 0) {
        setResults(data);
        setStatus(SearchStatus.SUCCESS);
      } else {
        setStatus(SearchStatus.EMPTY);
      }
    } catch (error: any) {
      console.error(error);
      setStatus(SearchStatus.ERROR);
      setErrorMessage(error.message || "An unexpected error occurred.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Search Bank Codes Instantly</h2>
            <p className="text-gray-600 text-lg">
              Enter the bank and branch details to get verified IFSC and MICR codes powered by AI.
            </p>
          </div>

          <SearchForm onSearch={handleSearch} isLoading={status === SearchStatus.LOADING} />

          <div className="space-y-6">
            {status === SearchStatus.LOADING && (
              <div className="space-y-4 animate-pulse">
                {[1, 2].map((i) => (
                  <div key={i} className="bg-white h-48 rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
                    <div className="h-8 bg-gray-200 rounded w-1/2 mb-8"></div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="h-12 bg-gray-200 rounded"></div>
                       <div className="h-12 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {status === SearchStatus.ERROR && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <ExclamationTriangleIcon className="h-5 w-5 text-red-400" aria-hidden="true" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">
                      {errorMessage}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {status === SearchStatus.EMPTY && (
              <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No results found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  We couldn't find any branches matching your query. Please check the spelling or try a broader location.
                </p>
              </div>
            )}

            {status === SearchStatus.SUCCESS && (
              <>
                 <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">
                      Found {results.length} result{results.length > 1 ? 's' : ''}
                    </h3>
                    <span className="flex items-center text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      <SparklesIcon className="w-3 h-3 mr-1 text-purple-500"/>
                      AI Generated
                    </span>
                 </div>
                {results.map((result, index) => (
                  <ResultCard key={`${result.ifsc}-${index}`} data={result} />
                ))}
                <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-4 mt-8">
                   <p className="text-xs text-yellow-800 text-center">
                     Disclaimer: While we strive for accuracy, please verify codes with the bank before high-value transactions.
                   </p>
                </div>
              </>
            )}
            
            {status === SearchStatus.IDLE && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 text-center text-gray-500 opacity-60">
                 <div>
                    <div className="font-semibold text-gray-900">Fast</div>
                    <div className="text-sm">Instant retrieval</div>
                 </div>
                 <div>
                    <div className="font-semibold text-gray-900">Accurate</div>
                    <div className="text-sm">Standardized format</div>
                 </div>
                 <div>
                    <div className="font-semibold text-gray-900">Easy</div>
                    <div className="text-sm">One-click copy</div>
                 </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-400">
            &copy; {new Date().getFullYear()} BankFinder. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;