"use client"

import { Calendar } from "@/components/ui/calendar"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import {
  Smartphone,
  Monitor,
  QrCode,
  Video,
  Settings,
  Wifi,
  Upload,
  Download,
  Play,
  RotateCcw,
  AlertTriangle,
  CheckCircle,
  Info,
  BookOpen,
  Users,
  Shield,
  Clock,
  HardDrive,
  Battery,
  Mic,
  Volume2,
  Eye,
  Search,
  Filter,
  Trash2,
  Plus,
  ArrowRight,
  ExternalLink,
  Copy,
  RefreshCw,
  Maximize,
  Home,
  ArrowLeft,
} from "lucide-react"
import { useRouter } from "next/navigation"

export function ComprehensiveGuide() {
  const [copiedText, setCopiedText] = useState("")
  const router = useRouter()

  const currentDomain = typeof window !== "undefined" ? window.location.origin : ""

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopiedText(label)
        setTimeout(() => {
          setCopiedText("")
        }, 2000)
      })
      .catch((err) => {
        console.error("Failed to copy text: ", err)
      })
  }

  // Add this function after the existing functions
  const goBack = () => {
    if (window.history.length > 1) {
      router.back()
    } else {
      router.push("/")
    }
  }

  // In the return statement, add the back button right after the opening div:
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Back Button */}
      <div className="mb-6">
        <Button variant="outline" onClick={goBack} className="flex items-center gap-2 hover:bg-gray-100 bg-transparent">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
      </div>

      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <BookOpen className="w-8 h-8 text-blue-600" />
          <h1 className="text-3xl md:text-4xl font-bold">Complete User Guide</h1>
        </div>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Everything you need to know about setting up and using the Live Classroom Monitoring System
        </p>
        <div className="flex items-center justify-center gap-4 mt-6">
          <Badge variant="outline" className="text-sm">
            <Clock className="w-4 h-4 mr-1" />
            Setup Time: 5-10 minutes
          </Badge>
          <Badge variant="outline" className="text-sm">
            <Users className="w-4 h-4 mr-1" />
            Supports Unlimited Devices
          </Badge>
          <Badge variant="outline" className="text-sm">
            <Shield className="w-4 h-4 mr-1" />
            Secure & Private
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="setup">Setup</TabsTrigger>
          <TabsTrigger value="mobile">Mobile Guide</TabsTrigger>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
          <TabsTrigger value="troubleshooting">Help</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="w-5 h-5" />
                System Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">What This System Does</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Turns any smartphone into a professional classroom recording device</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Streams live video feeds to a centralized monitoring dashboard</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Automatically saves and organizes all recordings</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Allows monitoring of multiple classrooms simultaneously</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Provides secure, persistent device connections</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-3">Key Benefits</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>
                        <strong>Cost-Effective:</strong> Use existing smartphones instead of expensive cameras
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>
                        <strong>Easy Setup:</strong> No technical expertise required
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>
                        <strong>Scalable:</strong> Add unlimited classrooms and devices
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>
                        <strong>Secure:</strong> All connections are encrypted and private
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>
                        <strong>Reliable:</strong> Automatic reconnection and backup systems
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-semibold mb-4">System Architecture</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card className="text-center p-4">
                    <Smartphone className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                    <h4 className="font-medium mb-1">Mobile Device</h4>
                    <p className="text-xs text-gray-600">Records & streams video</p>
                  </Card>
                  <Card className="text-center p-4">
                    <Wifi className="w-8 h-8 mx-auto mb-2 text-green-600" />
                    <h4 className="font-medium mb-1">Secure Connection</h4>
                    <p className="text-xs text-gray-600">Encrypted data transfer</p>
                  </Card>
                  <Card className="text-center p-4">
                    <Monitor className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                    <h4 className="font-medium mb-1">Dashboard</h4>
                    <p className="text-xs text-gray-600">Live monitoring & control</p>
                  </Card>
                  <Card className="text-center p-4">
                    <HardDrive className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                    <h4 className="font-medium mb-1">Cloud Storage</h4>
                    <p className="text-xs text-gray-600">Automatic backup</p>
                  </Card>
                </div>
              </div>

              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  <strong>Quick Start:</strong> The entire setup process takes less than 10 minutes. You'll need at
                  least one smartphone for recording and one computer/laptop for monitoring.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* System Requirements */}
          <Card>
            <CardHeader>
              <CardTitle>System Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Smartphone className="w-4 h-4" />
                    Mobile Device Requirements
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li>
                      • <strong>Operating System:</strong> iOS 12+ or Android 8+
                    </li>
                    <li>
                      • <strong>Camera:</strong> Rear-facing camera with HD recording
                    </li>
                    <li>
                      • <strong>Internet:</strong> Stable Wi-Fi or 4G/5G connection
                    </li>
                    <li>
                      • <strong>Storage:</strong> At least 2GB free space
                    </li>
                    <li>
                      • <strong>Battery:</strong> Recommended 80%+ for long recordings
                    </li>
                    <li>
                      • <strong>Browser:</strong> Chrome, Safari, Firefox, or Edge
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Monitor className="w-4 h-4" />
                    Monitoring Device Requirements
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li>
                      • <strong>Device:</strong> Laptop, desktop, or tablet
                    </li>
                    <li>
                      • <strong>Operating System:</strong> Windows 10+, macOS 10.14+, or Linux
                    </li>
                    <li>
                      • <strong>Browser:</strong> Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
                    </li>
                    <li>
                      • <strong>Internet:</strong> Broadband connection (10+ Mbps recommended)
                    </li>
                    <li>
                      • <strong>Screen:</strong> Minimum 1024x768 resolution
                    </li>
                    <li>
                      • <strong>RAM:</strong> 4GB+ recommended for multiple streams
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Setup Tab */}
        <TabsContent value="setup" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Complete Setup Guide
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Before You Start:</strong> Make sure both your mobile device and monitoring computer are
                  connected to the internet and have the latest browser versions installed.
                </AlertDescription>
              </Alert>

              <div className="space-y-8">
                {/* Step 1 */}
                <div className="border-l-4 border-blue-500 pl-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                      1
                    </div>
                    <h3 className="text-lg font-semibold">Access the System</h3>
                  </div>
                  <div className="space-y-4">
                    <p className="text-gray-700">Open your web browser and navigate to the system URL:</p>
                    <div className="bg-gray-100 p-3 rounded-lg">
                      <div className="flex items-center justify-between">
                        <code className="text-sm font-mono">{currentDomain}</code>
                        <Button size="sm" variant="outline" onClick={() => copyToClipboard(currentDomain, "URL")}>
                          {copiedText === "URL" ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      💡 <strong>Tip:</strong> Bookmark this URL on both your mobile device and computer for easy
                      access.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="border-l-4 border-green-500 pl-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">
                      2
                    </div>
                    <h3 className="text-lg font-semibold">Setup Mobile Device (Recording Station)</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">On Your Smartphone:</h4>
                        <ol className="list-decimal list-inside space-y-2 text-sm">
                          <li>Open the system URL in your mobile browser</li>
                          <li>The system will detect it's a mobile device</li>
                          <li>
                            Tap "Go to Mobile Recording" or navigate to <code>/mobile</code>
                          </li>
                          <li>Allow camera and microphone permissions when prompted</li>
                          <li>Enter your classroom name (e.g., "Math Room 101")</li>
                          <li>Enter your mobile phone number</li>
                          <li>Tap "Setup Device"</li>
                        </ol>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2 text-blue-800">Important Notes:</h4>
                        <ul className="space-y-1 text-sm text-blue-700">
                          <li>• Use a descriptive classroom name</li>
                          <li>• Include country code in phone number</li>
                          <li>• Keep the device plugged in for long recordings</li>
                          <li>• Position camera for optimal classroom view</li>
                          <li>• Ensure stable Wi-Fi connection</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="border-l-4 border-purple-500 pl-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold">
                      3
                    </div>
                    <h3 className="text-lg font-semibold">Setup Monitoring Dashboard</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">On Your Computer/Laptop:</h4>
                        <ol className="list-decimal list-inside space-y-2 text-sm">
                          <li>Open the system URL in your browser</li>
                          <li>
                            Click "Go to Monitoring Dashboard" or navigate to <code>/dashboard</code>
                          </li>
                          <li>Click the "Add Device" button</li>
                          <li>Choose connection method:</li>
                          <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                            <li>
                              <strong>QR Code:</strong> Scan the QR code from mobile device
                            </li>
                            <li>
                              <strong>Manual:</strong> Enter the mobile phone number
                            </li>
                          </ul>
                          <li>Click "Connect Device"</li>
                          <li>Wait for connection confirmation</li>
                        </ol>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2 text-purple-800">Connection Methods:</h4>
                        <div className="space-y-3 text-sm text-purple-700">
                          <div className="flex items-start gap-2">
                            <QrCode className="w-4 h-4 mt-0.5" />
                            <div>
                              <strong>QR Code (Recommended):</strong>
                              <p>Fastest and most secure method. QR code appears on mobile device after setup.</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <Smartphone className="w-4 h-4 mt-0.5" />
                            <div>
                              <strong>Mobile Number:</strong>
                              <p>Enter the same phone number used during mobile setup.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="border-l-4 border-orange-500 pl-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                      4
                    </div>
                    <h3 className="text-lg font-semibold">Start Recording & Monitoring</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">On Mobile Device:</h4>
                        <ol className="list-decimal list-inside space-y-2 text-sm">
                          <li>Adjust recording settings (quality, audio)</li>
                          <li>Position device for optimal classroom view</li>
                          <li>Tap "Start Recording"</li>
                          <li>Grant camera/microphone permissions if prompted</li>
                          <li>Verify "STREAMING" indicator appears</li>
                          <li>Keep device stable and connected</li>
                        </ol>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">On Dashboard:</h4>
                        <ol className="list-decimal list-inside space-y-2 text-sm">
                          <li>Select the connected device from the list</li>
                          <li>Live feed should appear automatically</li>
                          <li>Use controls to adjust audio, fullscreen, etc.</li>
                          <li>Monitor recording status and quality</li>
                          <li>Switch between multiple devices as needed</li>
                          <li>Access recordings in the Gallery tab</li>
                        </ol>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Setup Complete!</strong> Your classroom monitoring system is now ready. The mobile device will
                  automatically reconnect if the connection is lost, and all recordings are saved automatically.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Mobile Guide Tab */}
        <TabsContent value="mobile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="w-5 h-5" />
                Mobile Device Guide
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Interface Overview */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Mobile Interface Overview</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Main Components:</h4>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <div>
                          <strong>System Status Bar:</strong>
                          <p className="text-sm text-gray-600">Shows network strength, time, and battery level</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                        <div>
                          <strong>Device Setup Card:</strong>
                          <p className="text-sm text-gray-600">Configure classroom name and mobile number</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                        <div>
                          <strong>Recording Settings:</strong>
                          <p className="text-sm text-gray-600">Adjust video quality and audio settings</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                        <div>
                          <strong>Live Recording View:</strong>
                          <p className="text-sm text-gray-600">Camera preview with recording controls</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Status Indicators:</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Badge className="bg-green-500">Connected</Badge>
                        <span>Device is connected to dashboard</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Badge className="bg-red-500">STREAMING</Badge>
                        <span>Currently recording and streaming live</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Badge variant="secondary">Offline</Badge>
                        <span>No connection to dashboard</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Badge variant="outline">Uploading</Badge>
                        <span>Recording is being uploaded</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Step-by-step Usage */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Step-by-Step Usage</h3>
                <div className="space-y-6">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        1
                      </div>
                      Initial Device Setup
                    </h4>
                    <div className="ml-8 space-y-2 text-sm">
                      <p>• Enter a descriptive classroom name (e.g., "Mathematics Room 101", "Science Lab A")</p>
                      <p>• Provide your mobile number with country code (e.g., "+1234567890")</p>
                      <p>• Tap "Setup Device" to save configuration</p>
                      <p>• Device ID will be automatically generated</p>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        2
                      </div>
                      Configure Recording Settings
                    </h4>
                    <div className="ml-8 space-y-2 text-sm">
                      <p>
                        <strong>Video Quality Options:</strong>
                      </p>
                      <ul className="ml-4 space-y-1">
                        <li>
                          • <strong>480p:</strong> Basic quality, smaller file size, less bandwidth
                        </li>
                        <li>
                          • <strong>720p HD:</strong> Good quality, balanced performance (recommended)
                        </li>
                        <li>
                          • <strong>1080p Full HD:</strong> Best quality, larger files, more bandwidth
                        </li>
                      </ul>
                      <p>
                        <strong>Audio Settings:</strong> Toggle microphone on/off based on privacy requirements
                      </p>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <div className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        3
                      </div>
                      Position and Mount Device
                    </h4>
                    <div className="ml-8 space-y-2 text-sm">
                      <p>
                        <strong>Optimal Positioning:</strong>
                      </p>
                      <ul className="ml-4 space-y-1">
                        <li>• Place device at the back or side of classroom for full view</li>
                        <li>• Ensure camera is at appropriate height (4-6 feet recommended)</li>
                        <li>• Avoid backlighting from windows or bright lights</li>
                        <li>• Keep device stable using tripod or secure mount</li>
                        <li>• Ensure power source is nearby for long recordings</li>
                      </ul>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <div className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        4
                      </div>
                      Start Recording Session
                    </h4>
                    <div className="ml-8 space-y-2 text-sm">
                      <p>• Tap "Start Recording" button</p>
                      <p>• Grant camera and microphone permissions when prompted</p>
                      <p>• Verify camera preview appears correctly</p>
                      <p>• Look for "STREAMING" and "REC" indicators</p>
                      <p>• Monitor recording duration and file size</p>
                      <p>• Keep device screen active during recording</p>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <div className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        5
                      </div>
                      Monitor and Manage Recordings
                    </h4>
                    <div className="ml-8 space-y-2 text-sm">
                      <p>• Check "Recent Recordings" section for saved videos</p>
                      <p>• Monitor upload progress for each recording</p>
                      <p>• Verify recordings are marked as "Uploaded"</p>
                      <p>• Tap "Stop Recording" when session is complete</p>
                      <p>• Review recording quality and duration</p>
                    </div>
                  </div>
                </div>
              </div>

              <Alert>
                <Battery className="h-4 w-4" />
                <AlertDescription>
                  <strong>Battery Tip:</strong> For recordings longer than 2 hours, keep your device plugged in. The
                  system monitors battery level and will warn you if power is low.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Mobile Troubleshooting */}
          <Card>
            <CardHeader>
              <CardTitle>Mobile Device Troubleshooting</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-medium text-red-700 mb-2">Camera Not Working</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Check browser permissions for camera access</li>
                    <li>• Close other apps that might be using the camera</li>
                    <li>• Refresh the page and try again</li>
                    <li>• Try using a different browser (Chrome recommended)</li>
                  </ul>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <h4 className="font-medium text-yellow-700 mb-2">Poor Video Quality</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Check internet connection speed</li>
                    <li>• Lower video quality setting to 480p</li>
                    <li>• Move closer to Wi-Fi router</li>
                    <li>• Close other apps using internet</li>
                  </ul>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-medium text-blue-700 mb-2">Connection Issues</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Verify mobile number is entered correctly</li>
                    <li>• Check if dashboard is connected to same network</li>
                    <li>• Try regenerating QR code</li>
                    <li>• Restart the mobile app</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Dashboard Guide Tab */}
        <TabsContent value="dashboard" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="w-5 h-5" />
                Dashboard Guide
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Dashboard Overview */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Dashboard Overview</h3>
                <p className="text-gray-700 mb-4">
                  The monitoring dashboard is your central control center for managing all connected classroom devices
                  and recordings.
                </p>

                <div className="grid md:grid-cols-3 gap-4">
                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Eye className="w-5 h-5 text-blue-600" />
                      <h4 className="font-medium">Live Monitoring</h4>
                    </div>
                    <p className="text-sm text-gray-600">Watch live feeds from multiple classrooms simultaneously</p>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Video className="w-5 h-5 text-green-600" />
                      <h4 className="font-medium">Recording Gallery</h4>
                    </div>
                    <p className="text-sm text-gray-600">Browse, search, and manage all recorded videos</p>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Settings className="w-5 h-5 text-purple-600" />
                      <h4 className="font-medium">Device Management</h4>
                    </div>
                    <p className="text-sm text-gray-600">Add, remove, and configure connected devices</p>
                  </Card>
                </div>
              </div>

              <Separator />

              {/* Live Monitoring Section */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Live Monitoring Tab</h3>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">Device List Panel</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                          <span>
                            <strong>Green dot:</strong> Device is live and streaming
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                          <span>
                            <strong>Red dot (pulsing):</strong> Device is recording
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                          <span>
                            <strong>Gray dot:</strong> Device is offline
                          </span>
                        </li>
                      </ul>
                      <p className="text-sm text-gray-600 mt-3">
                        Click on any device to view its live feed in the main panel.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-3">Live Feed Controls</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Volume2 className="w-4 h-4" />
                          <span>Toggle audio on/off</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Maximize className="w-4 h-4" />
                          <span>Enter fullscreen mode</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <RotateCcw className="w-4 h-4" />
                          <span>Refresh connection</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <RefreshCw className="w-4 h-4" />
                          <span>Reload device list</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-800 mb-2">Adding New Devices</h4>
                    <ol className="list-decimal list-inside space-y-1 text-sm text-blue-700">
                      <li>Click the "Add Device" button</li>
                      <li>Choose QR Code or Manual Entry method</li>
                      <li>For QR Code: Scan or paste the QR data from mobile device</li>
                      <li>For Manual: Enter the mobile phone number</li>
                      <li>Click "Connect Device" and wait for confirmation</li>
                    </ol>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Recording Gallery Section */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Recording Gallery Tab</h3>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">Search and Filter</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <Search className="w-4 h-4" />
                          <span>Search by classroom name, category, or date</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Filter className="w-4 h-4" />
                          <span>Filter recordings by date range</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>Sort by recording date or duration</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-3">Recording Actions</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <Play className="w-4 h-4" />
                          <span>Play recording in browser</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Download className="w-4 h-4" />
                          <span>Download recording to local device</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <ExternalLink className="w-4 h-4" />
                          <span>Share recording link</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-medium text-green-800 mb-2">Recording Information</h4>
                    <p className="text-sm text-green-700 mb-2">Each recording card displays:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-green-700">
                      <li>Classroom name and category</li>
                      <li>Recording date and time</li>
                      <li>Duration and file size</li>
                      <li>Processing status</li>
                      <li>Thumbnail preview</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Device Management Section */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Device Management Tab</h3>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">Device Information</h4>
                      <p className="text-sm text-gray-600 mb-3">For each connected device, you can view:</p>
                      <ul className="space-y-1 text-sm">
                        <li>• Device ID and classroom name</li>
                        <li>• Mobile phone number</li>
                        <li>• Connection status and last seen time</li>
                        <li>• Stream quality and current viewers</li>
                        <li>• Total number of recordings</li>
                        <li>• Connection history</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-3">Device Actions</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <Plus className="w-4 h-4 text-green-600" />
                          <span>Add new device connection</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <RefreshCw className="w-4 h-4 text-blue-600" />
                          <span>Refresh device status</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Settings className="w-4 h-4 text-purple-600" />
                          <span>Configure device settings</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Trash2 className="w-4 h-4 text-red-600" />
                          <span>Remove device connection</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Important:</strong> Removing a device will disconnect it from the dashboard but won't
                      delete existing recordings. The device can be reconnected at any time using the same mobile
                      number.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Advanced Tab */}
        <TabsContent value="advanced" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Advanced Features & Tips
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Multiple Classroom Management */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Managing Multiple Classrooms</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Best Practices</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• Use descriptive naming conventions (e.g., "Math-Room101", "Science-LabA")</li>
                      <li>• Assign dedicated mobile devices to each classroom</li>
                      <li>• Create a schedule for recording sessions</li>
                      <li>• Monitor all devices from a central location</li>
                      <li>• Regularly check device battery levels and connections</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Scaling Considerations</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• Each device requires stable internet connection</li>
                      <li>• Monitor bandwidth usage for multiple streams</li>
                      <li>• Consider storage requirements for recordings</li>
                      <li>• Plan for device maintenance and updates</li>
                      <li>• Train staff on system usage and troubleshooting</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Quality and Performance */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Optimizing Quality and Performance</h3>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <Card className="p-4">
                      <h4 className="font-medium mb-2 flex items-center gap-2">
                        <Video className="w-4 h-4 text-blue-600" />
                        Video Quality
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>
                          • <strong>1080p:</strong> Best quality, high bandwidth
                        </li>
                        <li>
                          • <strong>720p:</strong> Good balance (recommended)
                        </li>
                        <li>
                          • <strong>480p:</strong> Lower quality, less bandwidth
                        </li>
                      </ul>
                    </Card>
                    <Card className="p-4">
                      <h4 className="font-medium mb-2 flex items-center gap-2">
                        <Wifi className="w-4 h-4 text-green-600" />
                        Network Requirements
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>
                          • <strong>1080p:</strong> 5-8 Mbps upload
                        </li>
                        <li>
                          • <strong>720p:</strong> 2-4 Mbps upload
                        </li>
                        <li>
                          • <strong>480p:</strong> 1-2 Mbps upload
                        </li>
                      </ul>
                    </Card>
                    <Card className="p-4">
                      <h4 className="font-medium mb-2 flex items-center gap-2">
                        <HardDrive className="w-4 h-4 text-purple-600" />
                        Storage Usage
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>
                          • <strong>1080p:</strong> ~1GB per hour
                        </li>
                        <li>
                          • <strong>720p:</strong> ~500MB per hour
                        </li>
                        <li>
                          • <strong>480p:</strong> ~250MB per hour
                        </li>
                      </ul>
                    </Card>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="font-medium text-yellow-800 mb-2">Performance Tips</h4>
                    <ul className="space-y-1 text-sm text-yellow-700">
                      <li>• Use 5GHz Wi-Fi networks when available</li>
                      <li>• Position devices close to Wi-Fi access points</li>
                      <li>• Avoid peak internet usage times for critical recordings</li>
                      <li>• Regularly clear browser cache and cookies</li>
                      <li>• Keep devices updated with latest browser versions</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Security and Privacy */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Security and Privacy</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Data Protection</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <Shield className="w-4 h-4 text-green-500 mt-0.5" />
                        <span>All video streams are encrypted during transmission</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Shield className="w-4 h-4 text-green-500 mt-0.5" />
                        <span>Recordings are stored securely with access controls</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Shield className="w-4 h-4 text-green-500 mt-0.5" />
                        <span>Device connections use unique, time-limited tokens</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Shield className="w-4 h-4 text-green-500 mt-0.5" />
                        <span>No personal data is stored beyond device identifiers</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Privacy Considerations</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• Inform students and staff about recording activities</li>
                      <li>• Follow institutional policies for video recording</li>
                      <li>• Consider audio recording implications</li>
                      <li>• Implement access controls for viewing recordings</li>
                      <li>• Establish retention policies for recorded content</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Automation and Scheduling */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Automation Features</h3>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">Automatic Features</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>Auto-reconnection when connection is lost</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>Automatic recording upload and backup</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>Quality adjustment based on network conditions</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>Battery and storage monitoring</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-3">Manual Controls</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• Start/stop recording sessions manually</li>
                        <li>• Adjust quality settings during recording</li>
                        <li>• Switch between multiple camera views</li>
                        <li>• Control audio recording independently</li>
                        <li>• Manage storage and cleanup old recordings</li>
                      </ul>
                    </div>
                  </div>

                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Future Updates:</strong> Scheduled recording, automatic quality adjustment, and advanced
                      analytics features are planned for future releases.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Troubleshooting Tab */}
        <TabsContent value="troubleshooting" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Troubleshooting Guide
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Common Issues */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Common Issues and Solutions</h3>
                <div className="space-y-6">
                  {/* Connection Issues */}
                  <div className="border border-red-200 rounded-lg p-4">
                    <h4 className="font-medium text-red-700 mb-3 flex items-center gap-2">
                      <Wifi className="w-4 h-4" />
                      Connection Problems
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <p className="font-medium text-sm mb-2">Device won't connect to dashboard:</p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 ml-4">
                          <li>Verify both devices are on the same network</li>
                          <li>Check mobile number is entered correctly (include country code)</li>
                          <li>Try regenerating QR code on mobile device</li>
                          <li>Clear browser cache and cookies</li>
                          <li>Restart both mobile app and dashboard</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-sm mb-2">Frequent disconnections:</p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 ml-4">
                          <li>Check Wi-Fi signal strength on mobile device</li>
                          <li>Move device closer to Wi-Fi router</li>
                          <li>Switch to 5GHz network if available</li>
                          <li>Disable power saving mode on mobile device</li>
                          <li>Keep mobile app in foreground during recording</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Video Quality Issues */}
                  <div className="border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-medium text-yellow-700 mb-3 flex items-center gap-2">
                      <Video className="w-4 h-4" />
                      Video Quality Issues
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <p className="font-medium text-sm mb-2">Poor video quality or choppy playback:</p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 ml-4">
                          <li>Lower video quality setting (try 720p or 480p)</li>
                          <li>Check internet upload speed (use speed test)</li>
                          <li>Close other apps using internet bandwidth</li>
                          <li>Ensure good lighting in classroom</li>
                          <li>Clean camera lens on mobile device</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-sm mb-2">Video not displaying on dashboard:</p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 ml-4">
                          <li>Refresh the dashboard page</li>
                          <li>Check if device is actually recording (look for REC indicator)</li>
                          <li>Try selecting different device from list</li>
                          <li>Verify browser supports video streaming</li>
                          <li>Disable browser extensions that might block video</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Audio Issues */}
                  <div className="border border-blue-200 rounded-lg p-4">
                    <h4 className="font-medium text-blue-700 mb-3 flex items-center gap-2">
                      <Mic className="w-4 h-4" />
                      Audio Problems
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <p className="font-medium text-sm mb-2">No audio in recordings:</p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 ml-4">
                          <li>Check if audio is enabled in mobile recording settings</li>
                          <li>Grant microphone permissions to browser</li>
                          <li>Test microphone with other apps</li>
                          <li>Check device volume and mute settings</li>
                          <li>Try using external microphone if available</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-sm mb-2">Audio quality issues:</p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 ml-4">
                          <li>Position device closer to audio source</li>
                          <li>Reduce background noise in classroom</li>
                          <li>Check for microphone obstructions</li>
                          <li>Adjust device orientation for better audio pickup</li>
                          <li>Consider using external microphone for better quality</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Storage and Upload Issues */}
                  <div className="border border-purple-200 rounded-lg p-4">
                    <h4 className="font-medium text-purple-700 mb-3 flex items-center gap-2">
                      <Upload className="w-4 h-4" />
                      Storage and Upload Issues
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <p className="font-medium text-sm mb-2">Recordings not uploading:</p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 ml-4">
                          <li>Check internet connection stability</li>
                          <li>Verify sufficient storage space on device</li>
                          <li>Wait for upload to complete (may take time for large files)</li>
                          <li>Try uploading during off-peak hours</li>
                          <li>Restart the mobile app and try again</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-sm mb-2">Storage space warnings:</p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 ml-4">
                          <li>Delete old recordings from device after upload</li>
                          <li>Lower video quality to reduce file sizes</li>
                          <li>Clear browser cache and temporary files</li>
                          <li>Move other files to external storage</li>
                          <li>Consider using device with more storage capacity</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Browser Compatibility */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Browser Compatibility</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Recommended Browsers</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>
                          <strong>Chrome 90+:</strong> Best performance and compatibility
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>
                          <strong>Firefox 88+:</strong> Good performance, privacy-focused
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>
                          <strong>Safari 14+:</strong> Optimized for iOS and macOS
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>
                          <strong>Edge 90+:</strong> Good Windows integration
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Browser Settings</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• Enable camera and microphone permissions</li>
                      <li>• Allow notifications for system alerts</li>
                      <li>• Disable ad blockers that might interfere</li>
                      <li>• Enable JavaScript and cookies</li>
                      <li>• Keep browser updated to latest version</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Getting Help */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Getting Additional Help</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Self-Help Resources</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        <span>Review this complete guide</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <RefreshCw className="w-4 h-4" />
                        <span>Try restarting devices and browsers</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Settings className="w-4 h-4" />
                        <span>Check system requirements and settings</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Search className="w-4 h-4" />
                        <span>Search online for specific error messages</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Contact Information</h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="font-medium text-sm mb-1">Technical Support</p>
                        <p className="text-sm text-gray-600">For technical issues and system problems</p>
                        <p className="text-sm text-blue-600">support@classroommonitor.com</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="font-medium text-sm mb-1">User Training</p>
                        <p className="text-sm text-gray-600">For setup assistance and training</p>
                        <p className="text-sm text-blue-600">training@classroommonitor.com</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  <strong>Quick Tip:</strong> Most issues can be resolved by refreshing the browser, checking internet
                  connection, and ensuring proper permissions are granted for camera and microphone access.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card>
            <CardHeader>
              <CardTitle>System Status Check</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-gray-600 mb-4">
                  Use this checklist to verify your system is working correctly:
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Mobile Device Checklist</h4>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>Camera permission granted</span>
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>Microphone permission granted</span>
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>Stable internet connection</span>
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>Device setup completed</span>
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>QR code generated successfully</span>
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>Recording starts without errors</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Dashboard Checklist</h4>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>Dashboard loads completely</span>
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>Device connection successful</span>
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>Live feed displays correctly</span>
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>Audio controls work properly</span>
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>Recordings appear in gallery</span>
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span>Device management functions work</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Access Footer */}
      <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-6">
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold mb-2">Quick Access Links</h2>
          <p className="text-blue-100">Jump directly to the section you need</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button
            variant="secondary"
            className="bg-white/20 hover:bg-white/30 text-white border-white/30"
            onClick={() => window.open(`${currentDomain}/mobile`, "_blank")}
          >
            <Smartphone className="w-4 h-4 mr-2" />
            Mobile App
          </Button>
          <Button
            variant="secondary"
            className="bg-white/20 hover:bg-white/30 text-white border-white/30"
            onClick={() => window.open(`${currentDomain}/dashboard`, "_blank")}
          >
            <Monitor className="w-4 h-4 mr-2" />
            Dashboard
          </Button>
          <Button
            variant="secondary"
            className="bg-white/20 hover:bg-white/30 text-white border-white/30"
            onClick={() => window.open(`${currentDomain}`, "_blank")}
          >
            <Home className="w-4 h-4 mr-2" />
            Home Page
          </Button>
          <Button
            variant="secondary"
            className="bg-white/20 hover:bg-white/30 text-white border-white/30"
            onClick={() => copyToClipboard(currentDomain, "System URL")}
          >
            {copiedText === "System URL" ? <CheckCircle className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
            Copy URL
          </Button>
        </div>
      </div>
    </div>
  )
}
