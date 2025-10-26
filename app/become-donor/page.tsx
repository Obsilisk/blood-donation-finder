import Header from "@/components/header"
import Footer from "@/components/footer"
import BecomeDonorForm from "@/components/become-donor-form"

export default function BecomeDonorPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gray-50 py-12">
        <BecomeDonorForm />
      </main>
      <Footer />
    </div>
  )
}
