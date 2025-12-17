import React, { useState } from 'react';
import { Building2, MapPin, Database, Phone, Mail, CheckCircle2, AlertCircle } from 'lucide-react';

const HealthcareValidationSystem = () => {
  const [formData, setFormData] = useState({
    hospitalName: '',
    pincode: '',
    address: '',
    latitude: '0.000000',
    longitude: '0.000000',
    city: '',
    state: '',
    dataSource: 'gov',
    lastUpdated: '2025/12/17',
    phone: '',
    email: ''
  });
  const [apiResult, setApiResult] = useState(null);
  const [apiError, setApiError] = useState(null);


  const [validationStatus, setValidationStatus] = useState(null);
  const [isValidating, setIsValidating] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const adjustCoordinate = (field, increment) => {
    setFormData(prev => ({
      ...prev,
      [field]: (parseFloat(prev[field]) + increment).toFixed(6)
    }));
  };

  const validateRecord = async () => {
  setIsValidating(true);
  setApiError(null);
  setApiResult(null);

  try {
    const response = await fetch("http://127.0.0.1:8000/validate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: formData.hospitalName,
        address: formData.address,
        pincode: formData.pincode,
        source: formData.dataSource
      })
    });

    if (!response.ok) {
      throw new Error("API request failed");
    }

    const data = await response.json();
    setApiResult(data);

    // Decision logic
    if (data.trust.overall_trust >= 0.85) {
      setValidationStatus("success");
    } else {
      setValidationStatus("error");
    }

  } catch (error) {
    console.error(error);
    setApiError("Backend not reachable");
    setValidationStatus("error");
  } finally {
    setIsValidating(false);
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl shadow-2xl p-8 mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
              <Building2 className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Healthcare Provider Validation System</h1>
              <p className="text-green-100">Verify and manage healthcare facility information</p>
            </div>
          </div>
        </div>

        {/* Main Form */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700">
          {/* Section 1: Facility Details */}
          <div className="p-8 border-b border-slate-700">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-green-500 text-white rounded-lg w-10 h-10 flex items-center justify-center font-bold text-lg">
                1
              </div>
              <h2 className="text-2xl font-bold text-white">Facility Details</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Hospital Name */}
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Hospital Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="hospitalName"
                  value={formData.hospitalName}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  placeholder="Enter hospital name"
                />
              </div>

              {/* Pincode */}
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Pincode <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Enter pincode"
                />
              </div>

              {/* Address */}
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Address <span className="text-red-400">*</span>
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                  placeholder="Enter complete address"
                />
              </div>

              {/* Coordinates */}
              <div className="md:col-span-1 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Latitude
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      name="latitude"
                      value={formData.latitude}
                      onChange={handleInputChange}
                      className="flex-1 bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                    <button
                      onClick={() => adjustCoordinate('latitude', -0.000001)}
                      className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition"
                    >
                      −
                    </button>
                    <button
                      onClick={() => adjustCoordinate('latitude', 0.000001)}
                      className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Longitude
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      name="longitude"
                      value={formData.longitude}
                      onChange={handleInputChange}
                      className="flex-1 bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                    <button
                      onClick={() => adjustCoordinate('longitude', -0.000001)}
                      className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition"
                    >
                      −
                    </button>
                    <button
                      onClick={() => adjustCoordinate('longitude', 0.000001)}
                      className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* City */}
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Enter city"
                />
              </div>

              {/* State */}
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  State
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Enter state"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Source Metadata */}
          <div className="p-8 border-b border-slate-700">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-emerald-500 text-white rounded-lg w-10 h-10 flex items-center justify-center font-bold text-lg">
                2
              </div>
              <h2 className="text-2xl font-bold text-white">Source Metadata</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Data Source
                </label>
                <select
                  name="dataSource"
                  value={formData.dataSource}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                >
                  <option value="gov">Government Database</option>
                  <option value="private">Private Registry</option>
                  <option value="public">Public Records</option>
                  <option value="verified">Verified Source</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Last Updated
                </label>
                <input
                  type="text"
                  name="lastUpdated"
                  value={formData.lastUpdated}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Contact Information */}
          <div className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-teal-500 text-white rounded-lg w-10 h-10 flex items-center justify-center font-bold text-lg">
                3
              </div>
              <h2 className="text-2xl font-bold text-white">Contact (Optional)</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  <Phone className="inline w-4 h-4 mr-2" />
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Enter phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  <Mail className="inline w-4 h-4 mr-2" />
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Enter email address"
                />
              </div>
            </div>

            {/* Validate Button */}
            <div className="mt-8">
              <button
                onClick={validateRecord}
                disabled={isValidating}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-slate-600 disabled:to-slate-600 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
              >
                {isValidating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Validating...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Validate Record
                  </>
                )}
              </button>
            </div>

            {/* Validation Status */}
            {validationStatus && (
              <div className={`mt-6 p-4 rounded-lg flex items-center gap-3 ${
                validationStatus === 'success' 
                  ? 'bg-green-500/20 border border-green-500/50' 
                  : 'bg-red-500/20 border border-red-500/50'
              }`}>
                {validationStatus === 'success' ? (
                  <>
                    <CheckCircle2 className="w-6 h-6 text-green-400" />
                    <div>
                      <p className="text-green-400 font-semibold">Validation Successful</p>
                      <p className="text-green-300 text-sm">All required fields are properly filled</p>
                    </div>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-6 h-6 text-red-400" />
                    <div>
                      <p className="text-red-400 font-semibold">Validation Failed</p>
                      <p className="text-red-300 text-sm">Please fill all required fields</p>
                    </div>
                  </>
                )}
              </div>
            )}

            {apiResult && (
  <div className="mt-6 bg-slate-900/60 border border-slate-700 rounded-xl p-6">
    <h3 className="text-xl font-semibold text-white mb-4">
      📊 ML Validation Result
    </h3>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="text-slate-300">
        Duplicate Probability:
        <span className="text-white font-bold ml-2">
          {(apiResult.duplicate_probability * 100).toFixed(0)}%
        </span>
      </div>

      <div className="text-slate-300">
        Overall Trust Score:
        <span className="text-white font-bold ml-2">
          {apiResult.trust.overall_trust.toFixed(2)}
        </span>
      </div>
    </div>

    <div className="mt-4">
      {apiResult.trust.overall_trust >= 0.85 && (
        <span className="px-4 py-2 rounded-lg bg-green-500/20 text-green-400 font-semibold">
          ✅ AUTO APPROVED (Golden Record)
        </span>
      )}
      {apiResult.trust.overall_trust < 0.85 && apiResult.trust.overall_trust >= 0.65 && (
        <span className="px-4 py-2 rounded-lg bg-yellow-500/20 text-yellow-400 font-semibold">
          🟡 NEEDS MANUAL REVIEW
        </span>
      )}
      {apiResult.trust.overall_trust < 0.65 && (
        <span className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400 font-semibold">
          🔴 EXCEPTION QUEUE
        </span>
      )}
    </div>
  </div>
)}

          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthcareValidationSystem;