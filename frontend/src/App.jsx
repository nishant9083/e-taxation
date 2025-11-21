import { useState } from "react";
import { ethers } from "ethers";
import ConnectWallet from "./ConnectWallet";
import Register from "./Register";
import FileTax from "./FileTax";
import PayTax from "./PayTax";
import AdminPanel from "./AdminPanel";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "./config";

export default function App() {
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState(null);
  const [activeTab, setActiveTab] = useState('register');

  async function onConnected(_provider, _account) {
    const signer = await _provider.getSigner();
    const c = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
    setProvider(_provider);
    setContract(c);
    setAccount(_account);
  }

  if (!contract) return <ConnectWallet onConnected={onConnected} />;

  const tabs = [
    { id: 'register', label: 'Register', component: <Register account={account} contract={contract} /> },
    { id: 'file', label: 'File Tax', component: <FileTax contract={contract} /> },
    { id: 'pay', label: 'Pay Tax', component: <PayTax contract={contract} /> },
    { id: 'admin', label: 'Admin', component: <AdminPanel contract={contract} /> }
  ];

  return (
    <div className="min-h-screen min-w-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">ETaxation System</h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Connected:</span>
              <span className="text-sm font-mono text-black bg-gray-100 px-2 py-1 rounded">
                {account?.slice(0, 6)}...{account?.slice(-4)}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          {tabs.find(tab => tab.id === activeTab)?.component}
        </div>
      </main>
    </div>
  );
}
