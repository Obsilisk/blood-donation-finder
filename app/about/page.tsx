import Header from "@/components/header";
import Footer from "@/components/footer";
import { Heart, AlertCircle, CheckCircle } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              About Blood Donation
            </h1>
            <p className="text-lg text-gray-600">
              Learn about the importance of blood donation and how you can make
              a difference
            </p>
          </div>

          {/* Importance Section */}
          <section className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <div className="flex items-start gap-4 mb-6">
              <Heart className="w-8 h-8 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Why Blood Donation Matters
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Blood donation is one of the most valuable gifts you can give
                  to another person. Every two seconds, someone in the world
                  needs blood. Blood transfusions are critical for patients
                  undergoing surgery, cancer treatment, or dealing with blood
                  disorders.
                </p>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold">•</span>
                    <span>One donation can save up to 3 lives</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold">•</span>
                    <span>
                      Blood cannot be manufactured; it can only come from donors
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold">•</span>
                    <span>
                      Regular donors help maintain a stable blood supply
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold">•</span>
                    <span>Donation is safe and takes only 10-15 minutes</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Eligibility Section */}
          <section className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <div className="flex items-start gap-4 mb-6">
              <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Eligibility Criteria
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  To donate blood safely, you must meet certain health and age
                  requirements:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Basic Requirements
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li>• Age: 18-65 years</li>
                      <li>• Weight: At least 50 kg (110 lbs)</li>
                      <li>• Good general health</li>
                      <li>• Valid ID required</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Donation Frequency
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li>• Wait 56 days between donations</li>
                      <li>• Maximum 5 donations per year</li>
                      <li>• Platelet donors: every 2 days</li>
                      <li>• Plasma donors: every 2 days</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Myths vs Facts Section */}
          <section className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-start gap-4 mb-6">
              <AlertCircle className="w-8 h-8 text-red-600 flex-shrink-0 mt-1" />
              <div className="w-full">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Myths vs Facts
                </h2>

                <div className="space-y-4">
                  {/* Myth 1 */}
                  <div className="border-l-4 border-red-600 pl-4 py-2">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      ❌ Myth: Donating blood makes you weak
                    </h3>
                    <p className="text-gray-700">
                      ✅ Fact: Your body replenishes blood quickly. Most donors
                      feel fine after donation. Drink fluids and eat a snack to
                      recover faster.
                    </p>
                  </div>

                  {/* Myth 2 */}
                  <div className="border-l-4 border-red-600 pl-4 py-2">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      ❌ Myth: You can catch diseases from donating blood
                    </h3>
                    <p className="text-gray-700">
                      ✅ Fact: All equipment is sterile and used only once.
                      There is no risk of catching any disease from donating
                      blood.
                    </p>
                  </div>

                  {/* Myth 3 */}
                  <div className="border-l-4 border-red-600 pl-4 py-2">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      ❌ Myth: Donating blood is painful
                    </h3>
                    <p className="text-gray-700">
                      ✅ Fact: You may feel a slight pinch when the needle is
                      inserted, but the process is generally painless. Most
                      donors report minimal discomfort.
                    </p>
                  </div>

                  {/* Myth 4 */}
                  <div className="border-l-4 border-red-600 pl-4 py-2">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      ❌ Myth: Only certain blood types are needed
                    </h3>
                    <p className="text-gray-700">
                      ✅ Fact: All blood types are needed. O- is the universal
                      donor, but all types are valuable for different patients.
                    </p>
                  </div>

                  {/* Myth 5 */}
                  <div className="border-l-4 border-red-600 pl-4 py-2">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      ❌ Myth: You need to fast before donating
                    </h3>
                    <p className="text-gray-700">
                      ✅ Fact: You should eat a healthy meal before donating.
                      Avoid fatty foods and alcohol for 24 hours before
                      donation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
