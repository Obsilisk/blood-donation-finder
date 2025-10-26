"use client"

import type React from "react"

import { useState } from "react"
import { Heart, CheckCircle } from "lucide-react"

const BLOOD_GROUPS = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"]

export default function BecomeDonorForm() {
  const [formData, setFormData] = useState({
    name: "",
    bloodGroup: "",
    city: "",
    contact: "",
    lastDonation: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Get existing donors from localStorage
    const existing = localStorage.getItem("donors")
    const donors = existing ? JSON.parse(existing) : []

    // Add new donor
    const newDonor = {
      id: Date.now().toString(),
      ...formData,
    }

    donors.push(newDonor)
    localStorage.setItem("donors", JSON.stringify(donors))

    setSubmitted(true)
    setFormData({
      name: "",
      bloodGroup: "",
      city: "",
      contact: "",
      lastDonation: "",
    })

    // Reset success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Become a Donor</h1>
        <p className="text-lg text-gray-600">Register as a blood donor and help save lives in your community</p>
      </div>

      {submitted && (
        <div className="mb-8 bg-green-50 border-2 border-green-600 rounded-xl p-6 flex items-start gap-4">
          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-green-900 mb-1">Registration Successful!</h3>
            <p className="text-green-800">
              Thank you for registering as a blood donor. You can now be found by people in need of your blood type.
            </p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-lg p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
            />
          </div>

          {/* Blood Group */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Blood Group *</label>
            <select
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
            >
              <option value="">Select your blood group</option>
              {BLOOD_GROUPS.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </div>

          {/* City */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">City *</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
              placeholder="Enter your city"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
            />
          </div>

          {/* Contact */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Number *</label>
            <input
              type="tel"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              required
              placeholder="Enter your phone number"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
            />
          </div>

          {/* Last Donation */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Last Donation Date</label>
            <input
              type="date"
              name="lastDonation"
              value={formData.lastDonation}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
          >
            <Heart className="w-5 h-5" />
            Register as Donor
          </button>
        </form>

        {/* Info Box */}
        <div className="mt-8 bg-red-50 border-l-4 border-red-600 p-6 rounded-lg">
          <h3 className="font-bold text-red-900 mb-2">Eligibility Requirements</h3>
          <ul className="text-red-800 space-y-1 text-sm">
            <li>• Must be 18-65 years old</li>
            <li>• Weigh at least 50 kg (110 lbs)</li>
            <li>• Be in good health</li>
            <li>• Wait at least 56 days between donations</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
