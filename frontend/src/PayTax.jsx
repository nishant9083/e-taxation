import { useState } from "react";
import { ethers } from "ethers";

export default function PayTax({ contract }) {
  const [year, setYear] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  async function pay() {
    if (!year || !amount) return;
    
    setLoading(true);
    try {
      const tx = await contract.payTax(Number(year), {
        value: ethers.parseUnits(amount)
      });
      await tx.wait();
    } catch (error) {
      console.error("Payment failed:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-linear-to-br from-gray-800 to-gray-900 text-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-center mb-2">💰 Pay Tax</h2>
        <p className="text-gray-400 text-sm text-center">Submit your tax payment securely</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Tax Year</label>
          <input 
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            type="number"
            placeholder="e.g., 2024"
            value={year}
            onChange={e => setYear(e.target.value)} 
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Amount (ETH)</label>
          <input 
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            type="number"
            step="0.001"
            placeholder="0.00"
            value={amount}
            onChange={e => setAmount(e.target.value)} 
          />
        </div>

        <button 
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors duration-200 flex items-center justify-center"
          onClick={pay}
          disabled={!year || !amount || loading}
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Processing...
            </>
          ) : (
            "Pay Tax"
          )}
        </button>
      </div>
    </div>
  );
}
