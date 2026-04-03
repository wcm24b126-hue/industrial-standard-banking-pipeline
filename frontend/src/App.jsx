import { useState } from 'react';

function App() {
  const [activeTab, setActiveTab] = useState('deposit');
  const [accountNum, setAccountNum] = useState('');
  const [targetAccount, setTargetAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // The base URL of your Spring Boot Backend
  const API_URL = "http://localhost:8080/api/bank";

  const handleTransaction = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    let url = '';
    
    // Decide which Spring Boot endpoint to hit based on the active tab
    if (activeTab === 'deposit') {
      url = `${API_URL}/deposit?accNum=${accountNum}&amount=${amount}`;
    } else if (activeTab === 'withdraw') {
      url = `${API_URL}/withdraw?accNum=${accountNum}&amount=${amount}`;
    } else if (activeTab === 'transfer') {
      url = `${API_URL}/transfer?fromAcc=${accountNum}&toAcc=${targetAccount}&amount=${amount}`;
    }

    try {
      const response = await fetch(url, { method: 'POST' });
      const data = await response.text();
      setMessage(data); // Display the message from Java (✅ or ❌)
    } catch (error) {
      setMessage("❌ System Error: Could not connect to Bank Server. Is Spring Boot running?");
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        
        {/* Header */}
        <div className="bg-blue-800 p-6 text-white text-center">
          <h1 className="text-2xl font-bold tracking-wider">UNIVOTEC BANK</h1>
          <p className="text-blue-200 text-sm mt-1">Teller Operations Dashboard</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-200">
          <button 
            onClick={() => { setActiveTab('deposit'); setMessage(''); }}
            className={`flex-1 py-3 font-semibold ${activeTab === 'deposit' ? 'text-blue-800 border-b-2 border-blue-800' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            Deposit
          </button>
          <button 
            onClick={() => { setActiveTab('withdraw'); setMessage(''); }}
            className={`flex-1 py-3 font-semibold ${activeTab === 'withdraw' ? 'text-blue-800 border-b-2 border-blue-800' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            Withdraw
          </button>
          <button 
            onClick={() => { setActiveTab('transfer'); setMessage(''); }}
            className={`flex-1 py-3 font-semibold ${activeTab === 'transfer' ? 'text-blue-800 border-b-2 border-blue-800' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            Transfer
          </button>
        </div>

        {/* Action Form */}
        <form onSubmit={handleTransaction} className="p-6 space-y-4">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {activeTab === 'transfer' ? 'From Account Number' : 'Account Number'}
            </label>
            <input 
              type="text" 
              required
              placeholder="e.g. ACC-001-2024"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              value={accountNum}
              onChange={(e) => setAccountNum(e.target.value)}
            />
          </div>

          {activeTab === 'transfer' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">To Account Number</label>
              <input 
                type="text" 
                required
                placeholder="e.g. ACC-002-2024"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                value={targetAccount}
                onChange={(e) => setTargetAccount(e.target.value)}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount (LKR)</label>
            <input 
              type="number" 
              required
              min="1"
              step="0.01"
              placeholder="0.00"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-800 text-white font-bold py-3 rounded-md hover:bg-blue-900 transition duration-200 disabled:bg-blue-400"
          >
            {loading ? 'Processing...' : `Execute ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}`}
          </button>

          {/* System Message Display */}
          {message && (
            <div className={`p-4 rounded-md mt-4 font-medium text-sm ${message.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {message}
            </div>
          )}
        </form>

      </div>
    </div>
  );
}

export default App;