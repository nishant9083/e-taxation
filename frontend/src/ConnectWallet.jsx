import { useState } from "react";
import { ethers } from "ethers";

export default function ConnectWallet({ onConnected }) {
  const [account, setAccount] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);

  async function connectWallet() {
    setIsConnecting(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      console.log(accounts);
      setAccount(accounts[0]);
      onConnected(provider, accounts[0]);
    } catch (error) {
      console.error("Failed to connect wallet:", error);
    } finally {
      setIsConnecting(false);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-w-screen min-h-screen bg-gray-100">
    <div className="flex items-center gap-2">
      {account ? (
        <div className="flex items-center gap-3 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-green-700 font-medium">
            {account.slice(0, 6)}...{account.slice(-4)}
          </span>
        </div>
      ) : (
        <button
          className={`
            px-6 py-3 font-medium rounded-lg transition-all duration-200
            ${isConnecting 
              ? "bg-gray-400 cursor-not-allowed" 
              : "bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform hover:scale-105"
            }
            text-white shadow-lg hover:shadow-xl
          `}
          onClick={connectWallet}
          disabled={isConnecting}
        >
          {isConnecting ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Connecting...
            </div>
          ) : (
            "Connect Wallet"
          )}
        </button>
      )}
    </div>
  </div>
  );
}
