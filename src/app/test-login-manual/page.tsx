/**
 * Manual Login Test Page
 * Simple form to test authentication without React complexity
 */

'use client';

import { useState } from 'react';

export default function ManualLoginTest() {
  const [email, setEmail] = useState('ahn@itera.dk');
  const [password, setPassword] = useState('');
  const [output, setOutput] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput({ message: 'Testing login...', type: 'loading' });

    try {
      console.log('🔍 Testing login for:', email);

      const response = await fetch('/api/manual-login-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const result = await response.json();

      console.log('📊 Result:', result);

      setOutput(result);
    } catch (err) {
      console.error('❌ Error:', err);
      setOutput({
        success: false,
        error: err instanceof Error ? err.message : 'Unknown error'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-4">Manual Login Test</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border rounded"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border rounded"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? 'Testing...' : 'Test Login'}
          </button>
        </form>

        <div className="mt-6 p-4 bg-gray-50 rounded border">
          {!output && (
            <p className="text-sm text-gray-600">Results will appear here...</p>
          )}
          
          {output?.type === 'loading' && (
            <p className="text-blue-600">{output.message}</p>
          )}
          
          {output?.success && (
            <div className="text-green-600">
              <p className="font-bold">✅ Login Successful!</p>
              <pre className="text-xs mt-2 overflow-auto bg-gray-100 p-2 rounded">
                {JSON.stringify(output, null, 2)}
              </pre>
              <button
                onClick={() => window.location.href = '/auth/select-profile'}
                className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                Go to Select Profile
              </button>
            </div>
          )}
          
          {output?.success === false && (
            <div className="text-red-600">
              <p className="font-bold">❌ Login Failed</p>
              <p className="text-sm mt-2">{output.error}</p>
              <pre className="text-xs mt-2 overflow-auto bg-gray-100 p-2 rounded">
                {JSON.stringify(output, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
