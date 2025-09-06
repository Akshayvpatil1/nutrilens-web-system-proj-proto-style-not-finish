import React, { useState } from 'react';
import { Shield, ShieldAlert, AlertCircle, CheckCircle, Loader2, Globe, Search } from 'lucide-react';

interface PredictionResult {
  is_phishing: boolean;
  confidence: number;
  explanation: string;
  risk_factors: string[];
  safe_indicators: string[];
}

function App() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Mock API call - replace with actual backend endpoint
  const analyzeUrl = async (inputUrl: string): Promise<PredictionResult> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock prediction logic for demonstration
    const suspiciousPatterns = [
      'bit.ly', 'tinyurl', 'paypal', 'amazon', 'microsoft', 'google',
      'secure', 'verify', 'suspended', 'urgent', 'click-here'
    ];
    
    const isPhishing = suspiciousPatterns.some(pattern => 
      inputUrl.toLowerCase().includes(pattern)
    ) || inputUrl.includes('-') || inputUrl.length > 50;

    const confidence = Math.random() * 0.3 + (isPhishing ? 0.7 : 0.8);
    
    if (isPhishing) {
      return {
        is_phishing: true,
        confidence,
        explanation: "This URL shows multiple indicators of a phishing attempt. It uses suspicious patterns commonly found in malicious websites.",
        risk_factors: [
          "Contains suspicious keywords",
          "Uses URL shortening patterns", 
          "Domain structure appears deceptive",
          "May impersonate legitimate services"
        ],
        safe_indicators: []
      };
    } else {
      return {
        is_phishing: false,
        confidence,
        explanation: "This URL appears to be legitimate with no significant red flags detected by our AI model.",
        safe_indicators: [
          "Clean domain structure",
          "No suspicious patterns detected",
          "Matches legitimate website patterns",
          "No deceptive elements found"
        ],
        risk_factors: []
      };
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Validate URL format
      new URL(url.startsWith('http') ? url : `https://${url}`);
      
      const prediction = await analyzeUrl(url);
      setResult(prediction);
    } catch {
      setError('Please enter a valid URL');
    } finally {
      setLoading(false);
    }
  };

  const ResultCard = ({ result }: { result: PredictionResult }) => {
    const isPhishing = result.is_phishing;
    const confidencePercent = Math.round(result.confidence * 100);

    return (
      <div className={`mt-8 p-6 rounded-2xl border-2 transition-all duration-500 ${
        isPhishing 
          ? 'bg-red-50 border-red-200 shadow-red-100' 
          : 'bg-green-50 border-green-200 shadow-green-100'
      } shadow-lg`}>
        <div className="flex items-center mb-4">
          {isPhishing ? (
            <ShieldAlert className="text-red-500 mr-3" size={28} />
          ) : (
            <CheckCircle className="text-green-500 mr-3" size={28} />
          )}
          <div>
            <h3 className={`text-xl font-bold ${isPhishing ? 'text-red-700' : 'text-green-700'}`}>
              {isPhishing ? '❌ Phishing Detected' : '✅ Safe URL'}
            </h3>
            <p className="text-gray-600">Confidence: {confidencePercent}%</p>
          </div>
        </div>

        <div className={`w-full bg-gray-200 rounded-full h-2 mb-4`}>
          <div
            className={`h-2 rounded-full transition-all duration-1000 ${
              isPhishing ? 'bg-red-500' : 'bg-green-500'
            }`}
            style={{ width: `${confidencePercent}%` }}
          />
        </div>

        <p className="text-gray-700 mb-4">{result.explanation}</p>

        {result.risk_factors.length > 0 && (
          <div className="mb-4">
            <h4 className="font-semibold text-red-700 mb-2 flex items-center">
              <AlertCircle size={16} className="mr-2" />
              Risk Factors:
            </h4>
            <ul className="list-disc list-inside space-y-1 text-red-600">
              {result.risk_factors.map((factor, index) => (
                <li key={index}>{factor}</li>
              ))}
            </ul>
          </div>
        )}

        {result.safe_indicators.length > 0 && (
          <div>
            <h4 className="font-semibold text-green-700 mb-2 flex items-center">
              <CheckCircle size={16} className="mr-2" />
              Safe Indicators:
            </h4>
            <ul className="list-disc list-inside space-y-1 text-green-600">
              {result.safe_indicators.map((indicator, index) => (
                <li key={index}>{indicator}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-blue-100 rounded-full">
              <Shield className="text-blue-600" size={48} />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Phishing URL Detection with AI
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Protect yourself from malicious websites with our advanced AI-powered detection system.
            Enter any URL to check if it's safe or potentially dangerous.
          </p>
        </div>

        {/* Main Form */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="url" className="block text-lg font-semibold text-gray-700 mb-3">
                  Enter URL to Analyze
                </label>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    id="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com or example.com"
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 text-lg"
                    disabled={loading}
                  />
                </div>
                {error && (
                  <p className="mt-2 text-red-600 flex items-center">
                    <AlertCircle size={16} className="mr-2" />
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading || !url.trim()}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-purple-700 focus:ring-4 focus:ring-blue-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin mr-2" size={20} />
                    Analyzing URL...
                  </>
                ) : (
                  <>
                    <Search className="mr-2" size={20} />
                    Analyze URL
                  </>
                )}
              </button>
            </form>

            {/* Results */}
            {result && <ResultCard result={result} />}
          </div>

          {/* Features */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <div className="text-blue-500 mb-4">
                <Shield size={32} />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">AI-Powered Detection</h3>
              <p className="text-gray-600">Advanced machine learning models trained on millions of URLs to detect phishing attempts with high accuracy.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <div className="text-green-500 mb-4">
                <CheckCircle size={32} />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Real-time Analysis</h3>
              <p className="text-gray-600">Get instant results with detailed explanations of why a URL is flagged as safe or potentially malicious.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <div className="text-purple-500 mb-4">
                <AlertCircle size={32} />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Detailed Insights</h3>
              <p className="text-gray-600">Understand the risk factors and safety indicators that influence our AI's decision-making process.</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 py-8 border-t border-gray-200">
          <p className="text-gray-600">
            Built with React, FastAPI, and advanced machine learning models for maximum protection.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;