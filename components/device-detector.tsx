"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Smartphone, Monitor, ArrowRight } from "lucide-react"
import Link from "next/link"

export function DeviceDetector() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null)

  useEffect(() => {
    const checkDevice = () => {
      const userAgent = navigator.userAgent.toLowerCase()
      const isMobileDevice = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent)
      const isSmallScreen = window.innerWidth < 768
      setIsMobile(isMobileDevice || isSmallScreen)
    }

    checkDevice()
    window.addEventListener("resize", checkDevice)
    return () => window.removeEventListener("resize", checkDevice)
  }, [])

  if (isMobile === null) return null

  return (
    <div className="mb-8">
      {isMobile ? (
        <Card className="border-blue-200 bg-blue-50 max-w-md mx-auto">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Smartphone className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-blue-800 mb-2">📱 Mobile Device Detected</h3>
            <p className="text-sm text-blue-700 mb-4">Perfect! You can use this device for classroom recording.</p>
            <Link href="/mobile">
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                <Smartphone className="w-4 h-4 mr-2" />
                Go to Mobile Recording
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <p className="text-xs text-blue-600 mt-3">Or continue browsing to see all options</p>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-purple-200 bg-purple-50 max-w-md mx-auto">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Monitor className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-purple-800 mb-2">💻 Desktop/Laptop Detected</h3>
            <p className="text-sm text-purple-700 mb-4">
              Great! You can use this device for monitoring multiple classrooms.
            </p>
            <Link href="/dashboard">
              <Button className="w-full bg-purple-600 hover:bg-purple-700">
                <Monitor className="w-4 h-4 mr-2" />
                Go to Monitoring Dashboard
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <p className="text-xs text-purple-600 mt-3">Or continue browsing to see all options</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
