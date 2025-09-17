import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
      <div className="container py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-balance">
            AI-Powered Study Management with 
            <span className="text-primary-100"> Parental Oversight</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100 text-balance">
            Combining intelligent learning assistance with comprehensive progress tracking to ensure effective study sessions and focused learning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/topics" className="btn bg-white text-primary-600 hover:bg-primary-50 px-8 py-3 text-lg">
              Explore Learning Topics
            </Link>
            <Link href="/parent-dashboard" className="btn bg-primary-500 text-white hover:bg-primary-400 border border-primary-400 px-8 py-3 text-lg">
              Parent Dashboard
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}