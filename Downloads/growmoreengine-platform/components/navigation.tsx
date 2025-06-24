"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Zap, Menu, X, Star, Building2, Users, Megaphone, LogIn, UserPlus } from "lucide-react"
import Image from "next/image"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-orange-200 shadow-lg">
      {/* Main Navigation Bar */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* GrowMoreEngine Logo - Left */}
            <Link href="/" className="flex items-center space-x-2 sm:space-x-3 group">
              <div className="relative">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                  <Zap className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
              </div>
              <div className="hidden xs:block">
                <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent">
                  GrowMoreEngine
                </h1>
                <p className="text-xs text-gray-600 font-medium hidden sm:block">Run by Boomers. Not Bots.</p>
                <p className="text-xs text-gray-500 hidden sm:block">Powered by StartHub Media</p>
              </div>
            </Link>

            {/* Desktop Navigation Menu - Center */}
            <div className="hidden lg:flex items-center space-x-1">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-gray-700 hover:text-orange-600 hover:bg-orange-50">
                    <Star className="w-4 h-4 mr-2" />
                    Reviews
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem asChild>
                    <Link href="/products">All Products</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/featured-reviews">Featured Reviews</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem disabled className="text-xs text-gray-500">
                    — Top Companies —
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/products/jammi-livercure-complex-forte">Jammi Ayurveda</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/products/k7-total-security">K7 Computing</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/products/milky-mist-paneer">Milky Mist</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/products/organic-shandy-veggies-greens">Organic Shandy</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/products/watsan-home-ro-system">Watsan Envirotech</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-gray-700 hover:text-orange-600 hover:bg-orange-50">
                    <Building2 className="w-4 h-4 mr-2" />
                    Companies
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem asChild>
                    <Link href="/companies">All Companies</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/companies/jammi">Jammi Ayurveda</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/companies/k7-computing">K7 Computing</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/companies/milky-mist">Milky Mist</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/companies/organic-shandy">Organic Shandy</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/companies/music-temple">Music Temple</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/companies/watsan">Watsan Envirotech</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="ghost"
                size="sm"
                asChild
                className="text-gray-700 hover:text-orange-600 hover:bg-orange-50"
              >
                <Link href="/founders">
                  <Users className="w-4 h-4 mr-2" />
                  Founders
                </Link>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-700 hover:text-orange-600 hover:bg-orange-50 font-medium"
                  >
                    <Megaphone className="w-4 h-4 mr-2" />
                    StartHub Media
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  <DropdownMenuItem asChild>
                    <Link href="/starthub-media" className="flex items-center">
                      <Megaphone className="w-4 h-4 mr-2" />
                      Platform Overview
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/starthub-media/dashboard" className="flex items-center">
                      <Building2 className="w-4 h-4 mr-2" />
                      Media Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem disabled className="text-xs text-gray-500">
                    — Content Hubs —
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/content-hubs/hrhub">HR Hub</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/content-hubs/finhub">Finance Hub</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/content-hubs/techhub">Tech Hub</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/content-hubs/marketinghub">Marketing Hub</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/content-hubs/saleshub">Sales Hub</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/content-hubs/retailhub">Retail Hub</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="ghost"
                size="sm"
                asChild
                className="text-gray-700 hover:text-orange-600 hover:bg-orange-50"
              >
                <Link href="/about">About</Link>
              </Button>
            </div>

            {/* Right Side - Auth & Actions */}
            <div className="flex items-center space-x-3">
              {/* Desktop Auth Buttons */}
              <div className="hidden md:flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-700 hover:text-orange-600 hover:bg-orange-50"
                  asChild
                >
                  <Link href="/starthub-media/login">
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </Link>
                </Button>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white"
                  asChild
                >
                  <Link href="/starthub-media/login?tab=signup">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Sign Up
                  </Link>
                </Button>
              </div>

              {/* Mobile menu button */}
              <div className="lg:hidden">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(!isOpen)}
                  className="text-gray-700 p-2"
                  aria-label={isOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isOpen}
                >
                  {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </Button>
              </div>
            </div>

            {/* StartHub Logo - Far Right (Hidden on small screens) */}
            <Link href="/starthub-media" className="hidden xl:block group ml-4">
              <div className="relative">
                <Image
                  src="/images/starthub-logo.png"
                  alt="StartHub Media"
                  width={40}
                  height={40}
                  className="group-hover:scale-105 transition-transform shadow-lg rounded-lg"
                />
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-green-500 rounded-lg blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden border-t border-orange-200 bg-white shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {/* Main Navigation Links */}
            <div className="space-y-1">
              <Link
                href="/products"
                className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <Star className="w-5 h-5 inline mr-3" />
                Product Reviews
              </Link>
              <Link
                href="/companies"
                className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <Building2 className="w-5 h-5 inline mr-3" />
                Companies
              </Link>
              <Link
                href="/founders"
                className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <Users className="w-5 h-5 inline mr-3" />
                Founders
              </Link>

              {/* StartHub Media Mobile Section */}
              <div className="bg-orange-50 rounded-lg p-2 my-2">
                <div className="text-sm font-semibold text-orange-700 px-2 py-1 mb-2">StartHub Media Platform</div>
                <Link
                  href="/starthub-media"
                  className="block px-4 py-2 text-sm text-gray-700 hover:text-orange-600 hover:bg-orange-100 rounded-md transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <Megaphone className="w-4 h-4 inline mr-2" />
                  Platform Overview
                </Link>
                <Link
                  href="/starthub-media/dashboard"
                  className="block px-4 py-2 text-sm text-gray-700 hover:text-orange-600 hover:bg-orange-100 rounded-md transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <Building2 className="w-4 h-4 inline mr-2" />
                  Media Dashboard
                </Link>
                <Link
                  href="/content-hubs"
                  className="block px-4 py-2 text-sm text-gray-700 hover:text-orange-600 hover:bg-orange-100 rounded-md transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Content Hubs
                </Link>
              </div>

              <Link
                href="/about"
                className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                About Us
              </Link>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 my-4"></div>

            {/* Auth Section */}
            <div className="space-y-2">
              <Link
                href="/starthub-media/login"
                className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <LogIn className="w-5 h-5 inline mr-3" />
                Login
              </Link>
              <Link
                href="/starthub-media/login?tab=signup"
                className="block px-4 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg text-center font-medium shadow-lg"
                onClick={() => setIsOpen(false)}
              >
                <UserPlus className="w-5 h-5 inline mr-3" />
                Sign Up
              </Link>
            </div>

            {/* CTA Section */}
            <div className="pt-4">
              <Link
                href="/submit"
                className="block px-4 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg text-center font-medium shadow-lg"
                onClick={() => setIsOpen(false)}
              >
                Submit Review
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
