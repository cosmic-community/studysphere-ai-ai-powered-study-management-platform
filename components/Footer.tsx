import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-secondary-900 text-white">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-xl font-bold">StudySphere AI</span>
            </div>
            <p className="text-secondary-300 text-sm">
              AI-powered study management platform with comprehensive parental oversight and personalized learning assistance.
            </p>
          </div>

          {/* Learning */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Learning</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/topics" className="text-secondary-300 hover:text-white transition-colors duration-200">
                  Learning Topics
                </Link>
              </li>
              <li>
                <Link href="/quizzes" className="text-secondary-300 hover:text-white transition-colors duration-200">
                  AI Quizzes
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-secondary-300 hover:text-white transition-colors duration-200">
                  Study Resources
                </Link>
              </li>
              <li>
                <Link href="/sessions" className="text-secondary-300 hover:text-white transition-colors duration-200">
                  Study Sessions
                </Link>
              </li>
            </ul>
          </div>

          {/* Parents */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">For Parents</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/parent-dashboard" className="text-secondary-300 hover:text-white transition-colors duration-200">
                  Parent Dashboard
                </Link>
              </li>
              <li>
                <Link href="/reports" className="text-secondary-300 hover:text-white transition-colors duration-200">
                  Progress Reports
                </Link>
              </li>
              <li>
                <Link href="/settings" className="text-secondary-300 hover:text-white transition-colors duration-200">
                  App Settings
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-800 mt-8 pt-8 text-center">
          <p className="text-secondary-400 text-sm">
            © {new Date().getFullYear()} StudySphere AI. All rights reserved. Built with Cosmic.
          </p>
        </div>
      </div>
    </footer>
  )
}