"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Smartphone, Monitor, QrCode, ArrowRight, Video, Settings } from "lucide-react"

export function ConnectionGuide() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">How to Connect Your Devices</h2>
        <p className="text-gray-600">Follow these simple steps to set up live classroom monitoring</p>
      </div>

      <Tabs defaultValue="mobile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="mobile" className="flex items-center gap-2">
            <Smartphone className="w-4 h-4" />
            Mobile Setup (Recording)
          </TabsTrigger>
          <TabsTrigger value="laptop" className="flex items-center gap-2">
            <Monitor className="w-4 h-4" />
            Laptop Setup (Monitoring)
          </TabsTrigger>
        </TabsList>

        {/* Mobile Setup Guide */}
        <TabsContent value="mobile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="w-5 h-5" />
                Setting Up Mobile Device for Recording
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Settings className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold mb-2">1. Device Setup</h3>
                  <p className="text-sm text-gray-600">
                    Open the mobile app and enter your classroom name and mobile number
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <QrCode className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-semibold mb-2">2. Generate QR Code</h3>
                  <p className="text-sm text-gray-600">
                    Your device will automatically generate a QR code for easy connection
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Video className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="font-semibold mb-2">3. Start Recording</h3>
                  <p className="text-sm text-gray-600">
                    Begin recording and streaming live to the monitoring dashboard
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Mobile App URL:</h4>
                <div className="flex items-center gap-2">
                  <code className="bg-white px-3 py-1 rounded text-sm flex-1">
                    {typeof window !== "undefined" ? `${window.location.origin}/mobile` : "your-domain.com/mobile"}
                  </code>
                  <Button
                    size="sm"
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        navigator.clipboard.writeText(`${window.location.origin}/mobile`)
                      }
                    }}
                  >
                    Copy
                  </Button>
                </div>
                <p className="text-xs text-blue-600 mt-2">
                  Open this URL on your mobile device to access the recording interface
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Laptop Setup Guide */}
        <TabsContent value="laptop" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="w-5 h-5" />
                Setting Up Laptop for Monitoring
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Monitor className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold mb-2">1. Open Dashboard</h3>
                  <p className="text-sm text-gray-600">Access the monitoring dashboard on your laptop browser</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <QrCode className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-semibold mb-2">2. Connect Device</h3>
                  <p className="text-sm text-gray-600">Scan QR code from mobile or enter mobile number manually</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Video className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="font-semibold mb-2">3. Monitor Live</h3>
                  <p className="text-sm text-gray-600">Watch live feeds and switch between multiple classrooms</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">Dashboard URL:</h4>
                  <div className="flex items-center gap-2">
                    <code className="bg-white px-3 py-1 rounded text-sm flex-1">
                      {typeof window !== "undefined"
                        ? `${window.location.origin}/dashboard`
                        : "your-domain.com/dashboard"}
                    </code>
                    <Button
                      size="sm"
                      onClick={() => {
                        if (typeof window !== "undefined") {
                          navigator.clipboard.writeText(`${window.location.origin}/dashboard`)
                        }
                      }}
                    >
                      Copy
                    </Button>
                  </div>
                  <p className="text-xs text-green-600 mt-2">
                    Open this URL on your laptop to access the monitoring dashboard
                  </p>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg">
                  <h4 className="font-semibold text-yellow-800 mb-2">Connection Methods:</h4>
                  <div className="space-y-2 text-sm text-yellow-700">
                    <div className="flex items-center gap-2">
                      <QrCode className="w-4 h-4" />
                      <span>
                        <strong>QR Code:</strong> Scan the QR code displayed on the mobile device
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4" />
                      <span>
                        <strong>Mobile Number:</strong> Enter the mobile number used during device setup
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Connection Flow Diagram */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Connection Flow</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center space-x-4 overflow-x-auto pb-4">
            <div className="flex flex-col items-center min-w-0">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                <Smartphone className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-sm font-medium">Mobile Device</p>
              <p className="text-xs text-gray-500">Setup & Record</p>
            </div>

            <ArrowRight className="text-gray-400 flex-shrink-0" />

            <div className="flex flex-col items-center min-w-0">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2">
                <QrCode className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-sm font-medium">QR Code</p>
              <p className="text-xs text-gray-500">Generated</p>
            </div>

            <ArrowRight className="text-gray-400 flex-shrink-0" />

            <div className="flex flex-col items-center min-w-0">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                <Monitor className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-sm font-medium">Laptop Dashboard</p>
              <p className="text-xs text-gray-500">Scan & Connect</p>
            </div>

            <ArrowRight className="text-gray-400 flex-shrink-0" />

            <div className="flex flex-col items-center min-w-0">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-2">
                <Video className="w-6 h-6 text-red-600" />
              </div>
              <p className="text-sm font-medium">Live Stream</p>
              <p className="text-xs text-gray-500">Monitor & Record</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
