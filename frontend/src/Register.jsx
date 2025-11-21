import { useState } from "react";

export default function Register({ contract }) {
  const [name, setName] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!panNumber.trim()) newErrors.panNumber = "PAN number is required";
    if (panNumber && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNumber.toUpperCase())) {
      newErrors.panNumber = "PAN number must be in format: ABCDE1234F";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  async function handleRegister() {
    if (!validateForm()) return;
    
    setIsLoading(true);
    try {
      const tx = await contract.registerTaxpayer(name.trim(), panNumber.toUpperCase());
      await tx.wait();
      console.log(tx);
      alert("Successfully registered as taxpayer!");
      setName("");
      setPanNumber("");
      setErrors({});
    } catch (error) {
      alert("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-linear-to-br from-gray-800 to-gray-900 text-white rounded-lg shadow-xl">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-300">Register Taxpayer</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Full Name</label>
          <input 
            className={`w-full px-4 py-2 bg-gray-700 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
              errors.name ? 'border-red-500' : 'border-gray-600'
            }`}
            placeholder="Enter your full name" 
            value={name}
            onChange={e => {
              setName(e.target.value);
              if (errors.name) setErrors({...errors, name: ''});
            }}
            disabled={isLoading}
          />
          {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">PAN NUMBER</label>
          <input 
            className={`w-full px-4 py-2 bg-gray-700 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors uppercase ${
              errors.panNumber ? 'border-red-500' : 'border-gray-600'
            }`}
            placeholder="Enter PAN number (e.g., ABCDE1234F)" 
            value={panNumber}
            onChange={e => {
              setPanNumber(e.target.value);
              if (errors.panNumber) setErrors({...errors, panNumber: ''});
            }}
            disabled={isLoading}
            maxLength={10}
          />
          {errors.panNumber && <p className="text-red-400 text-sm mt-1">{errors.panNumber}</p>}
        </div>

        <button 
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800"
          onClick={handleRegister}
          disabled={isLoading || !name.trim() || !panNumber.trim()}
        >
          {isLoading ? "Registering..." : "Register Taxpayer"}
        </button>
      </div>
    </div>
  );
}
