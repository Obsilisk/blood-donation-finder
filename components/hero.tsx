import Link from "next/link"
import { Heart, Users, MapPin } from "lucide-react"

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-red-50 to-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                <span className="text-red-600">Give Blood,</span>
                <br />
                Save Lives
              </h1>
              <p className="text-lg text-gray-600">
                Connect with blood donors in your community. Every donation can save up to three lives. Join our mission
                to ensure no one faces a blood shortage.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/find-donor"
                className="inline-flex items-center justify-center gap-2 bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl"
              >
                <MapPin className="w-5 h-5" />
                Find a Donor
              </Link>
              <Link
                href="/become-donor"
                className="inline-flex items-center justify-center gap-2 bg-white text-red-600 px-8 py-3 rounded-lg font-semibold border-2 border-red-600 hover:bg-red-50 transition-colors"
              >
                <Heart className="w-5 h-5" />
                Become a Donor
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              <div className="bg-white p-4 rounded-lg shadow-sm border border-red-100">
                <div className="text-2xl font-bold text-red-600">10K+</div>
                <div className="text-sm text-gray-600">Active Donors</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-red-100">
                <div className="text-2xl font-bold text-red-600">50+</div>
                <div className="text-sm text-gray-600">Cities Covered</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="hidden md:flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="bg-red-100 rounded-3xl p-8 shadow-xl">
                <div className="bg-white rounded-2xl p-8 space-y-6">
                  <div className="flex justify-center">
                    <div className="bg-red-600 rounded-full p-6">
                      <Heart className="w-12 h-12 text-white" />
                    </div>
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-bold text-gray-900">One Donation</h3>
                    <p className="text-gray-600">Can save up to 3 lives</p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-red-600" />
                      <span className="text-gray-700">Find nearby donors</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Heart className="w-5 h-5 text-red-600" />
                      <span className="text-gray-700">Register as donor</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-red-600" />
                      <span className="text-gray-700">Get location info</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
