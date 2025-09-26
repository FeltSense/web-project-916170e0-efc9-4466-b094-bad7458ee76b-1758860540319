'use client'

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Create a veterinary clini
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Website based on user requirements
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-lg text-gray-600 mb-6">
              Founded with a vision to provide exceptional service, Create a veterinary clini has been serving customers with dedication and excellence.
            </p>
            <p className="text-lg text-gray-600">
              We believe in innovation, quality, and customer satisfaction as the pillars of our success.
            </p>
          </div>
          <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
            <p className="text-gray-500">Company Image Placeholder</p>
          </div>
        </div>
      </div>
    </div>
  )
}