'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b border-secondary-200">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-xl font-bold text-secondary-900">StudySphere AI</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/topics" className="text-secondary-600 hover:text-primary-600 transition-colors duration-200">
              Learning Topics
            </Link>
            <Link href="/quizzes" className="text-secondary-600 hover:text-primary-600 transition-colors duration-200">
              AI Quizzes
            </Link>
            <Link href="/resources" className="text-secondary-600 hover:text-primary-600 transition-colors duration-200">
              Study Resources
            </Link>
            <Link href="/sessions" className="text-secondary-600 hover:text-primary-600 transition-colors duration-200">
              Study Sessions
            </Link>
            <Link href="/parent-dashboard" className="btn btn-primary">
              Parent Dashboard
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-secondary-600 hover:text-primary-600 hover:bg-secondary-50"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
              />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-secondary-200">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/topics" 
                className="text-secondary-600 hover:text-primary-600 transition-colors duration-200 px-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Learning Topics
              </Link>
              <Link 
                href="/quizzes" 
                className="text-secondary-600 hover:text-primary-600 transition-colors duration-200 px-2"
                onClick={() => setIsMenuOpen(false)}
              >
                AI Quizzes
              </Link>
              <Link 
                href="/resources" 
                className="text-secondary-600 hover:text-primary-600 transition-colors duration-200 px-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Study Resources
              </Link>
              <Link 
                href="/sessions" 
                className="text-secondary-600 hover:text-primary-600 transition-colors duration-200 px-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Study Sessions
              </Link>
              <Link 
                href="/parent-dashboard" 
                className="btn btn-primary w-full text-center mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Parent Dashboard
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}