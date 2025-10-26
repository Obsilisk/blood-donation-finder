"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Search, MapPin, Phone, Droplet } from "lucide-react"

interface Donor {
  id: string
  name: string
  bloodGroup: string
  city: string
  contact: string
  lastDonation: string
}

const BLOOD_GROUPS = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"]

export default function FindDonorContent() {
  const [donors, setDonors] = useState<Donor[]>([])
  const [filteredDonors, setFilteredDonors] = useState<Donor[]>([])
  const [bloodGroup, setBloodGroup] = useState("")
  const [city, setCity] = useState("")
  const [searched, setSearched] = useState(false)

  useEffect(() => {
    // Load donors from localStorage
    const stored = localStorage.getItem("donors")
    if (stored) {
      setDonors(JSON.parse(stored))
    }
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearched(true)

    let results = donors

    if (bloodGroup) {
      results = results.filter((d) => d.bloodGroup === bloodGroup)
    }

    if (city) {
      results = results.filter((d) => d.city.toLowerCase().includes(city.toLowerCase()))
    }

    setFilteredDonors(results)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Find a Donor</h1>
        <p className="text-lg text-gray-600">Search for blood donors in your area by blood group and city</p>
      </div>

      {/* Search Form */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Blood Group */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Blood Group</label>
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
              >
                <option value="">All Blood Groups</option>
                {BLOOD_GROUPS.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city name"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
              />
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                <Search className="w-5 h-5" />
                Search
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Results */}
      {searched && (
        <div>
          {filteredDonors.length > 0 ? (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Found {filteredDonors.length} donor{filteredDonors.length !== 1 ? "s" : ""}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {filteredDonors.map((donor) => (
                  <div
                    key={donor.id}
                    className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-red-600"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{donor.name}</h3>
                        <div className="flex items-center gap-2 mt-2">
                          <Droplet className="w-5 h-5 text-red-600" />
                          <span className="text-lg font-semibold text-red-600">{donor.bloodGroup}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 text-gray-600">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-red-600 flex-shrink-0" />
                        <span>{donor.city}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-red-600 flex-shrink-0" />
                        <a href={`tel:${donor.contact}`} className="text-red-600 hover:underline font-medium">
                          {donor.contact}
                        </a>
                      </div>
                      <div className="text-sm">
                        <span className="font-semibold text-gray-700">Last Donation:</span> {donor.lastDonation}
                      </div>
                    </div>

                    <button className="w-full mt-4 bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                      Contact Donor
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <Droplet className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No donors found</h3>
              <p className="text-gray-600">Try adjusting your search criteria or check back later</p>
            </div>
          )}
        </div>
      )}

      {!searched && (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Start searching</h3>
          <p className="text-gray-600">Use the search form above to find blood donors in your area</p>
        </div>
      )}
    </div>
  )
}
