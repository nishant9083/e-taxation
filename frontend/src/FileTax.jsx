import { useState } from "react";
import { ethers } from "ethers";
import UploadIPFS from "./UploadIPFS";

export default function FileTax({ contract }) {
  const [year, setYear] = useState("");
  const [income, setIncome] = useState("");
  const [deductions, setDeductions] = useState("");
  const [docHash, setDocHash] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit() {
    setIsSubmitting(true);
    try {
      const tx = await contract.fileTaxReturn(
        Number(year),
        ethers.parseUnits(income),
        ethers.parseUnits(deductions),
        docHash
      );
      await tx.wait();
      alert("Tax return submitted!");
      // Reset form
      setYear("");
      setIncome("");
      setDeductions("");
      setDocHash("");
    } catch (error) {
      alert("Error submitting tax return: " + error.message);
    }
    setIsSubmitting(false);
  }

  return (
    <div className="text-black min-h-screen bg-linear-to-br from-blue-50 via-white to-indigo-50 py-12 px-4">
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-linear-to-r from-blue-600 to-indigo-600 px-8 py-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">File Tax Return</h2>
                <p className="text-blue-100 text-sm">Submit your annual tax information securely</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className="p-8 space-y-6" onSubmit={(e) => { e.preventDefault(); submit(); }}>
            <div className="grid grid-cols-1 gap-6">
              {/* Tax Year */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Tax Year
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <div className="relative">
                  <input 
                    type="number" 
                    value={year}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300"
                    placeholder="e.g., 2024"
                    min="2000"
                    max="2030"
                    onChange={e => setYear(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Income and Deductions Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Annual Income
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">$</span>
                    <input 
                      type="number" 
                      value={income}
                      className="w-full pl-8 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300"
                      placeholder="75,000"
                      min="0"
                      onChange={e => setIncome(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Deductions
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">$</span>
                    <input 
                      type="number" 
                      value={deductions}
                      className="w-full pl-8 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300"
                      placeholder="12,000"
                      min="0"
                      onChange={e => setDeductions(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Upload Documents */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Upload Supporting Documents
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <UploadIPFS onUpload={(hash) => setDocHash(hash)} />
              </div>

              {/* Document Hash */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Document Hash
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <div className="relative">
                  <input                     
                    type="text" 
                    value={docHash}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300 font-mono text-sm"
                    placeholder="Document hash will appear here after upload"
                    onChange={e => setDocHash(e.target.value)}
                    readOnly
                    required
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                </div>
                <p className="text-xs text-gray-500">Cryptographic hash of your supporting documents</p>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button 
                type="submit"
                disabled={isSubmitting || !year || !income || !deductions || !docHash}
                className="w-full bg-linear-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center space-x-3">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Submitting Tax Return...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    <span>Submit Tax Return</span>
                  </div>
                )}
              </button>
            </div>

            {/* Security Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-6">
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm font-medium text-blue-800">Secure Blockchain Submission</p>
                  <p className="text-xs text-blue-600 mt-1">Your tax information will be encrypted and stored on the blockchain for maximum security and transparency.</p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
