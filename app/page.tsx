import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Monitor, Smartphone, Video, Shield, Wifi, Archive, Users, Clock } from "lucide-react"
import { DeviceDetector } from "@/components/device-detector"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 md:py-16">
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">Live Classroom Monitor</h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Professional real-time video recording and monitoring system for educational institutions. Stream live from
            any mobile device and monitor multiple classrooms from your dashboard.
          </p>
        </div>

        {/* Device-specific quick access */}
        <DeviceDetector />

        {/* Main Cards */}
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto mb-8 md:mb-16">
          <Card className="hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
            <CardHeader className="text-center pb-4 md:pb-6">
              <div className="mx-auto w-16 md:w-20 h-16 md:h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <Smartphone className="w-8 md:w-10 h-8 md:h-10 text-white" />
              </div>
              <CardTitle className="text-xl md:text-2xl mb-2">Mobile Recording</CardTitle>
              <CardDescription className="text-sm md:text-base">
                Transform any smartphone into a professional classroom recording station
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 md:space-y-6">
              <div className="grid gap-3 md:gap-4">
                <div className="flex items-center gap-3 p-2 md:p-3 bg-green-50 rounded-lg">
                  <Video className="w-4 md:w-5 h-4 md:h-5 text-green-600 flex-shrink-0" />
                  <span className="text-xs md:text-sm font-medium">HD video recording with live streaming</span>
                </div>
                <div className="flex items-center gap-3 p-2 md:p-3 bg-blue-50 rounded-lg">
                  <Wifi className="w-4 md:w-5 h-4 md:h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-xs md:text-sm font-medium">Real-time transmission to dashboard</span>
                </div>
                <div className="flex items-center gap-3 p-2 md:p-3 bg-purple-50 rounded-lg">
                  <Archive className="w-4 md:w-5 h-4 md:h-5 text-purple-600 flex-shrink-0" />
                  <span className="text-xs md:text-sm font-medium">Automatic cloud storage & backup</span>
                </div>
                <div className="flex items-center gap-3 p-2 md:p-3 bg-orange-50 rounded-lg">
                  <Shield className="w-4 md:w-5 h-4 md:h-5 text-orange-600 flex-shrink-0" />
                  <span className="text-xs md:text-sm font-medium">Secure QR code device pairing</span>
                </div>
              </div>
              <Link href="/mobile" className="block">
                <Button className="w-full" size="lg">
                  <Smartphone className="w-4 h-4 mr-2" />
                  Start Mobile Recording
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition-all duration-300 border-2 hover:border-purple-200">
            <CardHeader className="text-center pb-4 md:pb-6">
              <div className="mx-auto w-16 md:w-20 h-16 md:h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <Monitor className="w-8 md:w-10 h-8 md:h-10 text-white" />
              </div>
              <CardTitle className="text-xl md:text-2xl mb-2">Monitoring Dashboard</CardTitle>
              <CardDescription className="text-sm md:text-base">
                Monitor and manage multiple classroom feeds from a centralized dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 md:space-y-6">
              <div className="grid gap-3 md:gap-4">
                <div className="flex items-center gap-3 p-2 md:p-3 bg-green-50 rounded-lg">
                  <Monitor className="w-4 md:w-5 h-4 md:h-5 text-green-600 flex-shrink-0" />
                  <span className="text-xs md:text-sm font-medium">Multi-classroom live monitoring</span>
                </div>
                <div className="flex items-center gap-3 p-2 md:p-3 bg-blue-50 rounded-lg">
                  <Video className="w-4 md:w-5 h-4 md:h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-xs md:text-sm font-medium">Instant feed switching & controls</span>
                </div>
                <div className="flex items-center gap-3 p-2 md:p-3 bg-purple-50 rounded-lg">
                  <Archive className="w-4 md:w-5 h-4 md:h-5 text-purple-600 flex-shrink-0" />
                  <span className="text-xs md:text-sm font-medium">Complete recording gallery</span>
                </div>
                <div className="flex items-center gap-3 p-2 md:p-3 bg-orange-50 rounded-lg">
                  <Users className="w-4 md:w-5 h-4 md:h-5 text-orange-600 flex-shrink-0" />
                  <span className="text-xs md:text-sm font-medium">Device management & analytics</span>
                </div>
              </div>
              <Link href="/dashboard" className="block">
                <Button className="w-full bg-purple-600 hover:bg-purple-700" size="lg">
                  <Monitor className="w-4 h-4 mr-2" />
                  Open Monitoring Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Quick Access */}
        <div className="text-center mb-8 md:mb-16">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/guide">
              <Button size="lg" variant="outline" className="bg-white shadow-sm hover:shadow-md">
                📖 Complete User Guide
              </Button>
            </Link>
            <Link href="/help">
              <Button size="lg" variant="outline" className="bg-white shadow-sm hover:shadow-md">
                🆘 Help & Support
              </Button>
            </Link>
          </div>
        </div>

        {/* System Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8 md:mb-16">
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-blue-600 mb-1">∞</div>
              <div className="text-sm text-gray-600">Unlimited Devices</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-green-600 mb-1">24/7</div>
              <div className="text-sm text-gray-600">Live Monitoring</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-purple-600 mb-1">HD</div>
              <div className="text-sm text-gray-600">Video Quality</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-orange-600 mb-1">
                <Clock className="w-6 h-6 mx-auto" />
              </div>
              <div className="text-sm text-gray-600">Real-time</div>
            </CardContent>
          </Card>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg max-w-5xl mx-auto mb-8 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-8">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">1. Setup Mobile</h3>
              <p className="text-sm text-gray-600">
                Open the mobile app, enter classroom details, and position your device
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">2. Connect Dashboard</h3>
              <p className="text-sm text-gray-600">
                Scan QR code or enter mobile number to establish secure connection
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">3. Start Recording</h3>
              <p className="text-sm text-gray-600">Begin live recording with automatic streaming to your dashboard</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Monitor className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">4. Monitor & Archive</h3>
              <p className="text-sm text-gray-600">
                Watch live feeds, switch between classrooms, and access recordings
              </p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-6 md:p-8 max-w-4xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-center mb-6">Enterprise Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
              <span>Real-time HD video streaming</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
              <span>Automatic cloud backup</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
              <span>Multi-classroom monitoring</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
              <span>Secure device connections</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
              <span>QR code instant pairing</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
              <span>Cross-platform compatibility</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
              <span>Advanced recording management</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
              <span>Real-time analytics</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
