import { useState } from "react";

export default function AdminPanel({ contract }) {
  const [user, setUser] = useState("");
  const [year, setYear] = useState("");
  const [loading, setLoading] = useState(false);

  async function approve() {
    if (!user || !year) return;
    setLoading(true);
    try {
      const tx = await contract.approveTaxFiling(user, Number(year));
      await tx.wait();
      alert("Tax filing approved successfully!");
      setUser("");
      setYear("");
    } catch (error) {
      alert("Error approving filing: " + error.message);
    }
    setLoading(false);
  }

  async function reject() {
    if (!user || !year) return;
    const reason = prompt("Reason for rejection?");
    if (!reason) return;
    
    setLoading(true);
    try {
      const tx = await contract.rejectTaxFiling(user, Number(year), reason);
      await tx.wait();
      alert("Tax filing rejected successfully!");
      setUser("");
      setYear("");
    } catch (error) {
      alert("Error rejecting filing: " + error.message);
    }
    setLoading(false);
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-linear-to-r from-red-900 to-red-800 text-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Admin Panel</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">User Address</label>
          <input 
            className="w-full px-3 py-2 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-red-300" 
            placeholder="0x..." 
            value={user}
            onChange={e => setUser(e.target.value)} 
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Year</label>
          <input 
            className="w-full px-3 py-2 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-red-300" 
            placeholder="2024" 
            type="number"
            value={year}
            onChange={e => setYear(e.target.value)} 
          />
        </div>
        
        <div className="flex space-x-3 pt-4">
          <button 
            className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-500 px-4 py-2 rounded-md font-medium transition-colors"
            onClick={approve}
            disabled={loading || !user || !year}
          >
            {loading ? "Processing..." : "Approve Filing"}
          </button>
          
          <button 
            className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-500 px-4 py-2 rounded-md font-medium transition-colors"
            onClick={reject}
            disabled={loading || !user || !year}
          >
            {loading ? "Processing..." : "Reject Filing"}
          </button>
        </div>
      </div>
    </div>
  );
}
