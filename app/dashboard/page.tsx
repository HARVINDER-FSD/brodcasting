"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  Monitor,
  Video,
  Users,
  Settings,
  Play,
  Download,
  Eye,
  Plus,
  Trash2,
  Search,
  QrCode,
  Smartphone,
  Maximize,
  Volume2,
  VolumeX,
  RotateCcw,
  Calendar,
  Clock,
  HardDrive,
  Camera,
  Wifi,
  RefreshCw,
  AlertTriangle,
  ArrowLeft,
} from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useRouter } from "next/navigation"

interface ConnectedDevice {
  id: string
  name: string
  mobileNumber: string
  status: "live" | "recording" | "offline"
  lastSeen: string
  recordingCount: number
  currentViewers: number
  streamQuality: string
  connectedAt: string
}

interface Recording {
  id: string
  deviceId: string
  deviceName: string
  timestamp: string
  duration: string
  size: string
  thumbnail: string
  category: string
  status: "completed" | "processing" | "failed"
}

export default function MonitoringDashboard() {
  const router = useRouter()
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null)
  const [devices, setDevices] = useState<ConnectedDevice[]>([])
  const [recordings, setRecordings] = useState<Recording[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [newDeviceCode, setNewDeviceCode] = useState("")
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [showAddDevice, setShowAddDevice] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [lastRefresh, setLastRefresh] = useState(new Date())
  const [connectionError, setConnectionError] = useState("")

  const videoRef = useRef<HTMLVideoElement>(null)

  const goBack = () => {
    if (window.history.length > 1) {
      router.back()
    } else {
      router.push("/")
    }
  }

  // Load data on component mount
  useEffect(() => {
    loadDevices()
    loadRecordings()

    // Refresh data every 30 seconds
    const interval = setInterval(() => {
      loadDevices()
      loadRecordings()
      setLastRefresh(new Date())
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const loadDevices = async () => {
    try {
      console.log("Loading devices...")
      const response = await fetch("/api/devices")
      const data = await response.json()

      console.log("Devices response:", data)

      if (response.ok && data.success) {
        setDevices(data.devices || [])
        setConnectionError("")
      } else {
        console.error("Failed to load devices:", data.message)
        setConnectionError(data.message || "Failed to load devices")
      }
    } catch (error) {
      console.error("Error loading devices:", error)
      setConnectionError("Network error while loading devices")
    } finally {
      setIsLoading(false)
    }
  }

  const loadRecordings = async () => {
    try {
      const response = await fetch("/api/recordings")
      if (response.ok) {
        const data = await response.json()
        setRecordings(data.recordings || [])
      }
    } catch (error) {
      console.error("Error loading recordings:", error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "recording":
        return "bg-red-500"
      case "live":
        return "bg-green-500"
      case "offline":
        return "bg-gray-400"
      default:
        return "bg-gray-400"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "recording":
        return <Badge className="bg-red-500 text-white">Recording</Badge>
      case "live":
        return <Badge className="bg-green-500 text-white">Live</Badge>
      case "offline":
        return <Badge variant="secondary">Offline</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const addDevice = async () => {
    if (!newDeviceCode.trim()) return

    try {
      setConnectionError("")
      let deviceData

      console.log("Adding device with code:", newDeviceCode)

      // Try to parse as QR code data
      try {
        deviceData = JSON.parse(newDeviceCode)
        if (deviceData.type !== "classroom-device") {
          throw new Error("Invalid QR code")
        }
        console.log("Parsed QR code data:", deviceData)
      } catch {
        // Treat as mobile number
        deviceData = {
          deviceId: `DEV-${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
          classroomName: `Device ${newDeviceCode}`,
          mobileNumber: newDeviceCode,
          type: "classroom-device",
        }
        console.log("Created device data from mobile number:", deviceData)
      }

      const response = await fetch("/api/devices", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "connect",
          deviceId: deviceData.deviceId,
          mobileNumber: deviceData.mobileNumber,
          name: deviceData.classroomName,
        }),
      })

      const result = await response.json()
      console.log("Add device response:", result)

      if (response.ok && result.success) {
        // Refresh devices list
        await loadDevices()
        setNewDeviceCode("")
        setShowAddDevice(false)
        alert("Device connected successfully!")
      } else {
        throw new Error(result.message || "Failed to connect device")
      }
    } catch (error) {
      console.error("Error adding device:", error)
      const errorMessage = error instanceof Error ? error.message : "Failed to connect device"
      setConnectionError(errorMessage)
      alert(`Error: ${errorMessage}`)
    }
  }

  const removeDevice = async (id: string) => {
    if (!confirm("Are you sure you want to remove this device?")) return

    try {
      const response = await fetch(`/api/devices?deviceId=${id}`, {
        method: "DELETE",
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setDevices((prev) => prev.filter((d) => d.id !== id))
        if (selectedDevice === id) {
          setSelectedDevice(null)
        }
        alert("Device removed successfully!")
      } else {
        throw new Error(result.message || "Failed to remove device")
      }
    } catch (error) {
      console.error("Error removing device:", error)
      alert("Failed to remove device. Please try again.")
    }
  }

  const filteredRecordings = recordings.filter(
    (recording) =>
      recording.deviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recording.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recording.timestamp.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      videoRef.current?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const selectedDeviceData = devices.find((d) => d.id === selectedDevice)
  const liveDevices = devices.filter((d) => d.status !== "offline")
  const totalRecordings = devices.reduce((acc, d) => acc + d.recordingCount, 0)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" onClick={goBack} className="flex items-center gap-2 bg-transparent">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Live Monitoring Dashboard</h1>
                <p className="text-gray-600">
                  Monitor multiple classroom feeds in real-time • Last updated: {lastRefresh.toLocaleTimeString()}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  loadDevices()
                  loadRecordings()
                  setLastRefresh(new Date())
                }}
                disabled={isLoading}
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <Badge variant="outline" className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                {liveDevices.length} Live
              </Badge>
              <Badge variant="outline" className="flex items-center gap-2">
                <Video className="w-4 h-4" />
                {recordings.length} Recordings
              </Badge>
              <Badge variant="outline" className="flex items-center gap-2">
                <HardDrive className="w-4 h-4" />
                {totalRecordings} Total
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Connection Error Alert */}
      {connectionError && (
        <div className="container mx-auto px-4 py-2">
          <Alert className="border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-700">
              {connectionError}
              <Button
                variant="outline"
                size="sm"
                className="ml-2 h-6 text-xs bg-transparent"
                onClick={() => {
                  setConnectionError("")
                  loadDevices()
                }}
              >
                Retry
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      )}

      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="live" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="live" className="flex items-center gap-2">
              <Monitor className="w-4 h-4" />
              Live Monitoring
            </TabsTrigger>
            <TabsTrigger value="gallery" className="flex items-center gap-2">
              <Video className="w-4 h-4" />
              Recording Gallery
            </TabsTrigger>
            <TabsTrigger value="devices" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Device Management
            </TabsTrigger>
          </TabsList>

          {/* Live Monitoring Tab */}
          <TabsContent value="live" className="space-y-6">
            <div className="grid lg:grid-cols-4 gap-6">
              {/* Device List */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Connected Devices</CardTitle>
                      <Dialog open={showAddDevice} onOpenChange={setShowAddDevice}>
                        <DialogTrigger asChild>
                          <Button className="flex items-center gap-2">
                            <Plus className="w-4 h-4" />
                            Add Device
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle>Connect New Device</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-6">
                            <div className="text-center">
                              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Smartphone className="w-8 h-8 text-blue-600" />
                              </div>
                              <p className="text-sm text-gray-600">
                                Connect a mobile device to start monitoring its classroom feed
                              </p>
                            </div>

                            <Tabs defaultValue="qr" className="w-full">
                              <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="qr">QR Code</TabsTrigger>
                                <TabsTrigger value="manual">Manual Entry</TabsTrigger>
                              </TabsList>

                              <TabsContent value="qr" className="space-y-4">
                                <div className="text-center">
                                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8">
                                    <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                    <p className="text-sm text-gray-600 mb-4">
                                      Paste the QR code data from the mobile device
                                    </p>
                                    <Input
                                      placeholder="Paste QR code data here"
                                      value={newDeviceCode}
                                      onChange={(e) => setNewDeviceCode(e.target.value)}
                                      className="mb-4"
                                    />
                                    <Button variant="outline" onClick={addDevice} disabled={!newDeviceCode.trim()}>
                                      <QrCode className="w-4 h-4 mr-2" />
                                      Connect via QR Code
                                    </Button>
                                  </div>
                                </div>
                              </TabsContent>

                              <TabsContent value="manual" className="space-y-4">
                                <div>
                                  <Label>Mobile Number or Device ID</Label>
                                  <Input
                                    value={newDeviceCode}
                                    onChange={(e) => setNewDeviceCode(e.target.value)}
                                    placeholder="e.g., +1234567890 or DEV-A1B2C3D4"
                                  />
                                  <p className="text-xs text-gray-500 mt-1">
                                    Enter the mobile number or device ID from the mobile app
                                  </p>
                                </div>
                                <Button onClick={addDevice} className="w-full" disabled={!newDeviceCode.trim()}>
                                  <Wifi className="w-4 h-4 mr-2" />
                                  Connect Device
                                </Button>
                              </TabsContent>
                            </Tabs>

                            <div className="text-center text-xs text-gray-500">
                              <p>Make sure the mobile device is set up and ready for connection</p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {isLoading ? (
                      <div className="text-center py-8">
                        <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-2 text-gray-400" />
                        <p className="text-sm text-gray-500">Loading devices...</p>
                      </div>
                    ) : devices.length === 0 ? (
                      <div className="text-center py-8">
                        <Smartphone className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                        <p className="text-sm text-gray-500">No devices connected</p>
                        <p className="text-xs text-gray-400">Add a device to start monitoring</p>
                      </div>
                    ) : (
                      devices.map((device) => (
                        <div
                          key={device.id}
                          className={`p-3 rounded-lg border cursor-pointer transition-all ${
                            selectedDevice === device.id
                              ? "border-blue-500 bg-blue-50 shadow-md"
                              : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
                          }`}
                          onClick={() => setSelectedDevice(device.id)}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <div
                                className={`w-3 h-3 rounded-full ${getStatusColor(device.status)} ${
                                  device.status === "recording" ? "animate-pulse" : ""
                                }`}
                              />
                              <span className="font-medium text-sm truncate">{device.name}</span>
                            </div>
                          </div>
                          <div className="text-xs text-gray-500 space-y-1">
                            <p>ID: {device.id}</p>
                            <p>Mobile: {device.mobileNumber}</p>
                            <p>Last seen: {device.lastSeen}</p>
                            {device.status !== "offline" && (
                              <p>
                                Quality: {device.streamQuality} • Viewers: {device.currentViewers}
                              </p>
                            )}
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                            {getStatusBadge(device.status)}
                            <Badge variant="outline" className="text-xs">
                              {device.recordingCount} recordings
                            </Badge>
                          </div>
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Live Feed */}
              <div className="lg:col-span-3">
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Eye className="w-5 h-5" />
                        {selectedDeviceData ? selectedDeviceData.name : "Select a device to view live feed"}
                      </CardTitle>
                      {selectedDeviceData && (
                        <div className="flex items-center gap-2">
                          <Badge className={selectedDeviceData.status === "recording" ? "bg-red-500" : "bg-green-500"}>
                            {selectedDeviceData.status === "recording" ? "RECORDING" : "LIVE"}
                          </Badge>
                          <Button size="sm" variant="outline" onClick={() => setAudioEnabled(!audioEnabled)}>
                            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                          </Button>
                          <Button size="sm" variant="outline" onClick={toggleFullscreen}>
                            <Maximize className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                      {selectedDevice && selectedDeviceData?.status !== "offline" ? (
                        <div className="w-full h-full relative">
                          <video
                            ref={videoRef}
                            className="w-full h-full object-cover"
                            autoPlay
                            muted={!audioEnabled}
                            playsInline
                            poster="/placeholder.svg?height=400&width=600&text=Live+Stream"
                          />

                          {/* Live indicators */}
                          <div className="absolute top-4 left-4 flex gap-2">
                            <div
                              className={`px-3 py-1 rounded-full text-sm font-medium text-white flex items-center gap-2 ${
                                selectedDeviceData.status === "recording" ? "bg-red-500" : "bg-green-500"
                              }`}
                            >
                              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                              {selectedDeviceData.status === "recording" ? "RECORDING" : "LIVE"}
                            </div>
                            <div className="bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                              {selectedDeviceData.streamQuality}
                            </div>
                          </div>

                          {/* Stream info */}
                          <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                            {selectedDeviceData.currentViewers} viewer
                            {selectedDeviceData.currentViewers !== 1 ? "s" : ""}
                          </div>

                          {/* Controls overlay */}
                          <div className="absolute bottom-4 right-4 flex gap-2">
                            <Button
                              size="sm"
                              variant="secondary"
                              className="bg-black bg-opacity-50 text-white hover:bg-opacity-70"
                            >
                              <RotateCcw className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white">
                          <div className="text-center">
                            {selectedDevice ? (
                              <>
                                <AlertTriangle className="w-16 h-16 mx-auto mb-4 opacity-50" />
                                <p className="text-lg opacity-75">Device is offline</p>
                                <p className="text-sm opacity-50">Last seen: {selectedDeviceData?.lastSeen}</p>
                              </>
                            ) : (
                              <>
                                <Monitor className="w-16 h-16 mx-auto mb-4 opacity-50" />
                                <p className="text-lg opacity-75">Select a device to start monitoring</p>
                                <p className="text-sm opacity-50">Choose from the connected devices list</p>
                              </>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Recording Gallery Tab */}
          <TabsContent value="gallery" className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search recordings by classroom, category, or date..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <Calendar className="w-4 h-4" />
                Filter by Date
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredRecordings.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <Video className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg text-gray-600">No recordings found</p>
                  <p className="text-gray-500">
                    {searchTerm ? "Try adjusting your search criteria" : "Start recording to see videos here"}
                  </p>
                </div>
              ) : (
                filteredRecordings.map((recording) => (
                  <Card key={recording.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <img
                        src={recording.thumbnail || "/placeholder.svg?height=120&width=160&text=Recording"}
                        alt="Recording thumbnail"
                        className="w-full h-40 object-cover"
                      />
                      <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
                        {recording.duration}
                      </div>
                      <div className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded text-xs">
                        {recording.category}
                      </div>
                      {recording.status === "processing" && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                          <div className="text-white text-center">
                            <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-2" />
                            <p className="text-sm">Processing...</p>
                          </div>
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-medium mb-2 line-clamp-2">{recording.deviceName}</h3>
                      <div className="text-sm text-gray-500 space-y-1">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{new Date(recording.timestamp).toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <HardDrive className="w-3 h-3" />
                          <span>{recording.size}</span>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" className="flex-1" disabled={recording.status !== "completed"}>
                          <Play className="w-4 h-4 mr-1" />
                          Play
                        </Button>
                        <Button size="sm" variant="outline" disabled={recording.status !== "completed"}>
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* Device Management Tab */}
          <TabsContent value="devices" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Connected Devices ({devices.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {devices.length === 0 ? (
                  <div className="text-center py-12">
                    <Smartphone className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                    <p className="text-lg text-gray-600">No devices connected</p>
                    <p className="text-gray-500 mb-4">Connect your first device to start monitoring</p>
                    <Button onClick={() => setShowAddDevice(true)}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add First Device
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {devices.map((device) => (
                      <div key={device.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className={`w-4 h-4 rounded-full ${getStatusColor(device.status)}`} />
                          <div className="flex-1">
                            <h3 className="font-medium">{device.name}</h3>
                            <div className="text-sm text-gray-500 space-y-1">
                              <p>Device ID: {device.id}</p>
                              <p>Mobile: {device.mobileNumber}</p>
                              <p>Connected: {device.connectedAt}</p>
                              <p>Last seen: {device.lastSeen}</p>
                              {device.status !== "offline" && (
                                <p>
                                  Stream quality: {device.streamQuality} • Current viewers: {device.currentViewers}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {getStatusBadge(device.status)}
                          <Badge variant="outline">{device.recordingCount} recordings</Badge>
                          <Button size="sm" variant="destructive" onClick={() => removeDevice(device.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Alert>
              <QrCode className="h-4 w-4" />
              <AlertDescription>
                To connect a new device, use the mobile app to generate a QR code or provide the mobile number. Once
                connected, devices will automatically reconnect when they come online.
              </AlertDescription>
            </Alert>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
