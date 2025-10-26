import Header from "@/components/header"
import Footer from "@/components/footer"
import FindDonorContent from "@/components/find-donor-content"

export default function FindDonorPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gray-50 py-12">
        <FindDonorContent />
      </main>
      <Footer />
    </div>
  )
}
