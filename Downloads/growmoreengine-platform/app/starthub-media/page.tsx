import { ArrowRight, FileText, Video } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function Page() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Unlock the Power of Authentic Content</h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover how StarHub Media helps India's top companies build trust and drive results through compelling
            storytelling.
          </p>
          <Link href="/starthub-media/dashboard">
            <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-3 text-lg">
              Explore Our Solutions
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Sample Content Showcase */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">See What Our Marquee Companies Are Creating</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From K7 Computing's cybersecurity wisdom to Milky Mist's dairy empire insights - discover how India's most
              trusted brands are building authentic content that drives results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Sample content cards showcasing the boomer-style content */}
            <Card className="overflow-hidden hover:shadow-xl transition-all border-2 hover:border-orange-300">
              <div className="relative">
                <div className="bg-blue-500 h-1 w-full absolute top-0 left-0 z-10"></div>
                <Image
                  src="/images/k7-website-screenshot.jpg"
                  alt="K7 Computing Content"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 left-2 flex gap-2">
                  <Badge className="bg-blue-500">
                    <Video className="h-3 w-3 mr-1" />
                    Video
                  </Badge>
                  <Badge className="bg-blue-600">HR Hub</Badge>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">18:45</div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">
                  K7 Computing: How to Build a Cybersecurity Team That Actually Secures Things
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <Image
                    src="/images/k7-security-logo.png"
                    alt="K7 Computing"
                    width={24}
                    height={24}
                    className="rounded-full"
                  />
                  <span className="text-sm font-medium">K7 Computing</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  32 years of hiring hackers who hack for good, not for Bitcoin ransoms. Learn how K7 built India's most
                  trusted cybersecurity workforce.
                </p>
                <div className="bg-orange-50 p-3 rounded-lg">
                  <p className="text-xs text-orange-800 font-medium mb-1">Boomer Wisdom:</p>
                  <p className="text-xs text-orange-700 italic">
                    "Back in our day, the only virus we worried about was the flu. Now K7 hires people who fight digital
                    viruses for a living."
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-all border-2 hover:border-orange-300">
              <div className="relative">
                <div className="bg-emerald-500 h-1 w-full absolute top-0 left-0 z-10"></div>
                <Image
                  src="/images/milky-mist-complete-range.png"
                  alt="Milky Mist Content"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 left-2 flex gap-2">
                  <Badge className="bg-blue-500">
                    <Video className="h-3 w-3 mr-1" />
                    Video
                  </Badge>
                  <Badge className="bg-emerald-500">Finance Hub</Badge>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">28:45</div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">Milky Mist IPO Journey: From ₹50,000 to ₹5000 Crores</h3>
                <div className="flex items-center gap-2 mb-3">
                  <Image
                    src="/images/milky-mist-logo.png"
                    alt="Milky Mist"
                    width={24}
                    height={24}
                    className="rounded-full"
                  />
                  <span className="text-sm font-medium">Milky Mist</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  The most inspiring IPO story you've never heard - how a school dropout built a dairy empire worth
                  billions.
                </p>
                <div className="bg-orange-50 p-3 rounded-lg">
                  <p className="text-xs text-orange-800 font-medium mb-1">Boomer Wisdom:</p>
                  <p className="text-xs text-orange-700 italic">
                    "When a 16-year-old dropout creates more shareholder value than most MBA graduates, you realize
                    formal education is overrated."
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-all border-2 hover:border-orange-300">
              <div className="relative">
                <div className="bg-orange-500 h-1 w-full absolute top-0 left-0 z-10"></div>
                <Image
                  src="/images/jammi-website-homepage.jpeg"
                  alt="Jammi Ayurveda Content"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 left-2 flex gap-2">
                  <Badge className="bg-green-500">
                    <FileText className="h-3 w-3 mr-1" />
                    Article
                  </Badge>
                  <Badge className="bg-orange-500">Marketing Hub</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">Jammi Ayurveda: 127 Years of Authentic Marketing</h3>
                <div className="flex items-center gap-2 mb-3">
                  <Image
                    src="/images/jammi-founder-logo.png"
                    alt="Jammi Ayurveda"
                    width={24}
                    height={24}
                    className="rounded-full"
                  />
                  <span className="text-sm font-medium">Jammi Ayurveda</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  How to market traditional products in a modern world without losing your soul or your customers.
                </p>
                <div className="bg-orange-50 p-3 rounded-lg">
                  <p className="text-xs text-orange-800 font-medium mb-1">Boomer Wisdom:</p>
                  <p className="text-xs text-orange-700 italic">
                    "While brands struggle to appear authentic, Jammi has been authentically authentic for 127 years."
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Link href="/starthub-media/dashboard">
              <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-3 text-lg">
                Explore All Sample Content
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
