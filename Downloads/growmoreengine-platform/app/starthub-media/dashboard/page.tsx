"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  BarChart3,
  Users,
  Video,
  FileText,
  Mic,
  TrendingUp,
  Plus,
  Upload,
  Settings,
  Bell,
  Search,
  Filter,
  Eye,
  Clock,
  Zap,
  DollarSign,
  Cpu,
  Megaphone,
  Store,
  Building2,
  Calendar,
} from "lucide-react"
import { sampleContent, getFeaturedContent, getTrendingContent, getLatestContent } from "@/data/sample-content"

const hubIcons = {
  hrhub: { icon: <Users className="h-4 w-4" />, color: "bg-blue-500", name: "HR Hub" },
  finhub: { icon: <DollarSign className="h-4 w-4" />, color: "bg-emerald-500", name: "Finance Hub" },
  techhub: { icon: <Cpu className="h-4 w-4" />, color: "bg-purple-500", name: "Tech Hub" },
  marketinghub: { icon: <Megaphone className="h-4 w-4" />, color: "bg-orange-500", name: "Marketing Hub" },
  saleshub: { icon: <TrendingUp className="h-4 w-4" />, color: "bg-red-500", name: "Sales Hub" },
  retailhub: { icon: <Store className="h-4 w-4" />, color: "bg-amber-500", name: "Retail Hub" },
}

const contentTypeIcons = {
  video: { icon: <Video className="h-4 w-4" />, color: "bg-blue-500" },
  article: { icon: <FileText className="h-4 w-4" />, color: "bg-green-500" },
  podcast: { icon: <Mic className="h-4 w-4" />, color: "bg-purple-500" },
  "case-study": { icon: <BarChart3 className="h-4 w-4" />, color: "bg-amber-500" },
}

export default function StartHubMediaDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const featuredContent = getFeaturedContent()
  const trendingContent = getTrendingContent()
  const latestContent = getLatestContent()

  const stats = [
    { label: "Total Content", value: "156", change: "+12%", icon: <FileText className="h-5 w-5" /> },
    { label: "Total Views", value: "2.4M", change: "+18%", icon: <Eye className="h-5 w-5" /> },
    { label: "Active Hubs", value: "6", change: "0%", icon: <Building2 className="h-5 w-5" /> },
    { label: "Engagement Rate", value: "8.7%", change: "+5%", icon: <TrendingUp className="h-5 w-5" /> },
  ]

  const hubStats = [
    { hub: "techhub", name: "Tech Hub", content: 35, views: "520K", growth: "+22%" },
    { hub: "marketinghub", name: "Marketing Hub", content: 31, views: "480K", growth: "+18%" },
    { hub: "hrhub", name: "HR Hub", content: 28, views: "390K", growth: "+15%" },
    { hub: "saleshub", name: "Sales Hub", content: 26, views: "350K", growth: "+12%" },
    { hub: "finhub", name: "Finance Hub", content: 22, views: "280K", growth: "+25%" },
    { hub: "retailhub", name: "Retail Hub", content: 19, views: "240K", growth: "+20%" },
  ]

  const companies = [
    { id: "k7-computing", name: "K7 Computing", logo: "/images/k7-security-logo.png", content: 12 },
    { id: "milky-mist", name: "Milky Mist", logo: "/images/milky-mist-logo.png", content: 18 },
    { id: "jammi", name: "Jammi Ayurveda", logo: "/images/jammi-founder-logo.png", content: 15 },
    { id: "organic-shandy", name: "Organic Shandy", logo: "/placeholder.svg?height=40&width=40", content: 12 },
    { id: "watsan", name: "Watsan Envirotech", logo: "/images/watsan-logo.png", content: 10 },
    { id: "music-temple", name: "Music Temple", logo: "/images/music-temple-logo.png", content: 8 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/starthub-media" className="flex items-center">
                <Image src="/images/starthub-logo.png" alt="StartHub Media" width={32} height={32} className="mr-3" />
                <span className="text-xl font-bold text-gray-900">StartHub Media</span>
              </Link>
              <Badge className="ml-3 bg-orange-100 text-orange-800">Dashboard</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="h-5 w-5" />
              </Button>
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder-user.jpg" />
                <AvatarFallback>SM</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to StartHub Media</h1>
          <p className="text-gray-600">
            Create, manage, and distribute boomer-style content across all your content hubs. See how our marquee
            companies are building their brand power through authentic storytelling.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Button className="h-20 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
            <div className="text-center">
              <Plus className="h-6 w-6 mx-auto mb-1" />
              <span className="text-sm font-medium">Create Content</span>
            </div>
          </Button>
          <Button variant="outline" className="h-20 border-2 hover:border-orange-300">
            <div className="text-center">
              <Upload className="h-6 w-6 mx-auto mb-1" />
              <span className="text-sm font-medium">Upload Media</span>
            </div>
          </Button>
          <Button variant="outline" className="h-20 border-2 hover:border-orange-300">
            <div className="text-center">
              <BarChart3 className="h-6 w-6 mx-auto mb-1" />
              <span className="text-sm font-medium">Analytics</span>
            </div>
          </Button>
          <Button variant="outline" className="h-20 border-2 hover:border-orange-300">
            <div className="text-center">
              <Users className="h-6 w-6 mx-auto mb-1" />
              <span className="text-sm font-medium">Manage Users</span>
            </div>
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-green-600">{stat.change} from last month</p>
                  </div>
                  <div className="bg-orange-100 p-3 rounded-full">{stat.icon}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="content">Sample Content</TabsTrigger>
            <TabsTrigger value="hubs">Content Hubs</TabsTrigger>
            <TabsTrigger value="companies">Companies</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Hub Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Hub Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {hubStats.map((hub) => {
                    const hubInfo = hubIcons[hub.hub]
                    return (
                      <div key={hub.hub} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center">
                          <div className={`${hubInfo.color} p-2 rounded-lg mr-4`}>{hubInfo.icon}</div>
                          <div>
                            <h3 className="font-medium">{hub.name}</h3>
                            <p className="text-sm text-gray-600">{hub.content} pieces of content</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{hub.views} views</p>
                          <p className="text-sm text-green-600">{hub.growth}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {latestContent.slice(0, 5).map((content) => {
                    const hubInfo = hubIcons[content.hub]
                    const typeInfo = contentTypeIcons[content.content_type]
                    return (
                      <div key={content.id} className="flex items-center space-x-4 p-3 border rounded-lg">
                        <div className={`${typeInfo.color} p-2 rounded-lg`}>{typeInfo.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{content.title}</h4>
                          <div className="flex items-center space-x-2 text-xs text-gray-600">
                            <span>{content.company_name}</span>
                            <span>•</span>
                            <span>{hubInfo.name}</span>
                            <span>•</span>
                            <span>{content.posted}</span>
                          </div>
                        </div>
                        <div className="text-right text-sm">
                          <p className="font-medium">{content.views} views</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Sample Content Showcase</h2>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>
            </div>

            <Tabs defaultValue="featured" className="space-y-4">
              <TabsList>
                <TabsTrigger value="featured">Featured</TabsTrigger>
                <TabsTrigger value="trending">Trending</TabsTrigger>
                <TabsTrigger value="latest">Latest</TabsTrigger>
              </TabsList>

              <TabsContent value="featured">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredContent.map((content) => {
                    const hubInfo = hubIcons[content.hub]
                    const typeInfo = contentTypeIcons[content.content_type]
                    return (
                      <Card
                        key={content.id}
                        className="overflow-hidden hover:shadow-lg transition-all border-2 hover:border-orange-300"
                      >
                        <div className="relative">
                          <div className={`${hubInfo.color} h-1 w-full absolute top-0 left-0 z-10`}></div>
                          <Image
                            src={content.thumbnail || "/placeholder.svg"}
                            alt={content.title}
                            width={320}
                            height={180}
                            className="w-full h-48 object-cover"
                          />
                          {content.duration && (
                            <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                              {content.duration}
                            </div>
                          )}
                          <div className="absolute top-2 left-2 flex gap-2">
                            <Badge className={typeInfo.color}>
                              <div className="flex items-center">
                                {typeInfo.icon}
                                <span className="ml-1 capitalize">{content.content_type}</span>
                              </div>
                            </Badge>
                            <Badge className={hubInfo.color}>
                              <div className="flex items-center">
                                {hubInfo.icon}
                                <span className="ml-1">{hubInfo.name}</span>
                              </div>
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-medium text-sm mb-3 line-clamp-2">{content.title}</h3>
                          <div className="flex items-center gap-2 mb-3">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={content.company_logo || "/placeholder.svg"} />
                              <AvatarFallback>{content.company_name[0]}</AvatarFallback>
                            </Avatar>
                            <span className="text-xs font-medium">{content.company_name}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                            <div className="flex items-center">
                              <Eye className="w-3 h-3 mr-1" />
                              {content.views} views
                            </div>
                            <div className="flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {content.posted}
                            </div>
                          </div>
                          <div className="bg-orange-50 p-3 rounded-lg">
                            <p className="text-xs text-orange-800 font-medium mb-1">Boomer Wisdom:</p>
                            <p className="text-xs text-orange-700 italic">"{content.boomer_humor}"</p>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </TabsContent>

              <TabsContent value="trending">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {trendingContent.map((content, index) => {
                    const hubInfo = hubIcons[content.hub]
                    const typeInfo = contentTypeIcons[content.content_type]
                    return (
                      <Card
                        key={content.id}
                        className="overflow-hidden hover:shadow-lg transition-all border-2 hover:border-orange-300"
                      >
                        <div className="relative">
                          <div className={`${hubInfo.color} h-1 w-full absolute top-0 left-0 z-10`}></div>
                          <Image
                            src={content.thumbnail || "/placeholder.svg"}
                            alt={content.title}
                            width={320}
                            height={180}
                            className="w-full h-48 object-cover"
                          />
                          {content.duration && (
                            <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                              {content.duration}
                            </div>
                          )}
                          <div className="absolute top-2 left-2 flex gap-2">
                            <Badge className={typeInfo.color}>
                              <div className="flex items-center">
                                {typeInfo.icon}
                                <span className="ml-1 capitalize">{content.content_type}</span>
                              </div>
                            </Badge>
                            <Badge className="bg-red-500">
                              <div className="flex items-center">
                                <TrendingUp className="h-3 w-3" />
                                <span className="ml-1">#{index + 1} Trending</span>
                              </div>
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-medium text-sm mb-3 line-clamp-2">{content.title}</h3>
                          <div className="flex items-center gap-2 mb-3">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={content.company_logo || "/placeholder.svg"} />
                              <AvatarFallback>{content.company_name[0]}</AvatarFallback>
                            </Avatar>
                            <span className="text-xs font-medium">{content.company_name}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                            <div className="flex items-center">
                              <Eye className="w-3 h-3 mr-1" />
                              {content.views} views
                            </div>
                            <div className="flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {content.posted}
                            </div>
                          </div>
                          <div className="bg-orange-50 p-3 rounded-lg">
                            <p className="text-xs text-orange-800 font-medium mb-1">Target Audience:</p>
                            <p className="text-xs text-orange-700">{content.target_audience}</p>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </TabsContent>

              <TabsContent value="latest">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {latestContent.map((content) => {
                    const hubInfo = hubIcons[content.hub]
                    const typeInfo = contentTypeIcons[content.content_type]
                    return (
                      <Card
                        key={content.id}
                        className="overflow-hidden hover:shadow-lg transition-all border-2 hover:border-orange-300"
                      >
                        <div className="relative">
                          <div className={`${hubInfo.color} h-1 w-full absolute top-0 left-0 z-10`}></div>
                          <Image
                            src={content.thumbnail || "/placeholder.svg"}
                            alt={content.title}
                            width={320}
                            height={180}
                            className="w-full h-48 object-cover"
                          />
                          {content.duration && (
                            <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                              {content.duration}
                            </div>
                          )}
                          <div className="absolute top-2 left-2 flex gap-2">
                            <Badge className={typeInfo.color}>
                              <div className="flex items-center">
                                {typeInfo.icon}
                                <span className="ml-1 capitalize">{content.content_type}</span>
                              </div>
                            </Badge>
                            <Badge className="bg-green-500">
                              <div className="flex items-center">
                                <Zap className="h-3 w-3" />
                                <span className="ml-1">New</span>
                              </div>
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-medium text-sm mb-3 line-clamp-2">{content.title}</h3>
                          <div className="flex items-center gap-2 mb-3">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={content.company_logo || "/placeholder.svg"} />
                              <AvatarFallback>{content.company_name[0]}</AvatarFallback>
                            </Avatar>
                            <span className="text-xs font-medium">{content.company_name}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                            <div className="flex items-center">
                              <Eye className="w-3 h-3 mr-1" />
                              {content.views} views
                            </div>
                            <div className="flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {content.posted}
                            </div>
                          </div>
                          <div className="bg-orange-50 p-3 rounded-lg">
                            <p className="text-xs text-orange-800 font-medium mb-1">Key Takeaways:</p>
                            <ul className="text-xs text-orange-700 space-y-1">
                              {content.key_takeaways.slice(0, 2).map((takeaway, idx) => (
                                <li key={idx} className="flex items-start">
                                  <span className="mr-1">•</span>
                                  <span>{takeaway}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </TabsContent>
            </Tabs>
          </TabsContent>

          <TabsContent value="hubs" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Content Hubs Performance</h2>
              <Button className="bg-orange-600 hover:bg-orange-700">
                <Plus className="h-4 w-4 mr-2" />
                Create New Hub
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(hubIcons).map(([hubSlug, hubInfo]) => {
                const hubContent = sampleContent.filter((content) => content.hub === hubSlug)
                const totalViews = hubContent.reduce(
                  (sum, content) => sum + Number.parseInt(content.views.replace("K", "")),
                  0,
                )

                return (
                  <Card key={hubSlug} className="hover:shadow-lg transition-all border-2 hover:border-orange-300">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className={`${hubInfo.color} p-3 rounded-lg mr-4`}>{hubInfo.icon}</div>
                          <div>
                            <CardTitle className="text-lg">{hubInfo.name}</CardTitle>
                            <p className="text-sm text-gray-600">{hubContent.length} pieces of content</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {totalViews}K views
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span>Videos</span>
                          <span>{hubContent.filter((c) => c.content_type === "video").length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Articles</span>
                          <span>{hubContent.filter((c) => c.content_type === "article").length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Podcasts</span>
                          <span>{hubContent.filter((c) => c.content_type === "podcast").length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Case Studies</span>
                          <span>{hubContent.filter((c) => c.content_type === "case-study").length}</span>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t">
                        <Link href={`/content-hubs/${hubSlug}`}>
                          <Button variant="outline" className="w-full" size="sm">
                            View Hub
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="companies" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Marquee Companies</h2>
              <Button className="bg-orange-600 hover:bg-orange-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Company
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companies.map((company) => {
                const companyContent = sampleContent.filter((content) => content.company_id === company.id)
                const totalViews = companyContent.reduce(
                  (sum, content) => sum + Number.parseInt(content.views.replace("K", "")),
                  0,
                )

                return (
                  <Card key={company.id} className="hover:shadow-lg transition-all border-2 hover:border-orange-300">
                    <CardHeader>
                      <div className="flex items-center">
                        <Avatar className="h-12 w-12 mr-4">
                          <AvatarImage src={company.logo || "/placeholder.svg"} />
                          <AvatarFallback>{company.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{company.name}</CardTitle>
                          <p className="text-sm text-gray-600">{companyContent.length} pieces of content</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span>Total Views</span>
                          <span className="font-medium">{totalViews}K</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Avg. Engagement</span>
                          <span className="font-medium">8.{Math.floor(Math.random() * 9)}%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Content Types</span>
                          <span className="font-medium">{new Set(companyContent.map((c) => c.content_type)).size}</span>
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t">
                        <h4 className="text-sm font-medium mb-2">Recent Content:</h4>
                        <div className="space-y-2">
                          {companyContent.slice(0, 2).map((content) => {
                            const hubInfo = hubIcons[content.hub]
                            return (
                              <div key={content.id} className="flex items-center text-xs">
                                <div className={`${hubInfo.color} w-2 h-2 rounded-full mr-2`}></div>
                                <span className="truncate">{content.title}</span>
                              </div>
                            )
                          })}
                        </div>
                      </div>

                      <div className="mt-4">
                        <Link href={`/companies/${company.id}`}>
                          <Button variant="outline" className="w-full" size="sm">
                            View Company Profile
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>
        </Tabs>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Create Your Own Boomer-Style Content?</h2>
            <p className="text-lg mb-6 text-orange-100">
              Join our marquee companies in building authentic brand stories that resonate with real audiences. No
              fluff, no buzzwords, just honest content that drives results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-orange-600 hover:bg-gray-100" size="lg">
                <Plus className="h-5 w-5 mr-2" />
                Start Creating Content
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/20" size="lg">
                <Calendar className="h-5 w-5 mr-2" />
                Schedule Demo
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
