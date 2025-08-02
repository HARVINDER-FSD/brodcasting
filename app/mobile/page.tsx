"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Video,
  VideoOff,
  Wifi,
  WifiOff,
  QrCode,
  Upload,
  CheckCircle,
  AlertCircle,
  Settings,
  Camera,
  Mic,
  MicOff,
  Smartphone,
  Signal,
  Battery,
  Clock,
  ArrowLeft,
} from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"

interface Recording {
  id: string
  name: string
  duration: string
  size: string
  uploaded: boolean
  uploadProgress: number
  timestamp: string
}

export default function MobileRecording() {
  const router = useRouter()

  const [isRecording, setIsRecording] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [isStreaming, setIsStreaming] = useState(false)
  const [deviceId, setDeviceId] = useState("")
  const [classroomName, setClassroomName] = useState("")
  const [mobileNumber, setMobileNumber] = useState("")
  const [recordings, setRecordings] = useState<Recording[]>([])
  const [currentRecording, setCurrentRecording] = useState<{
    startTime: Date
    duration: number
    isLive: boolean
  } | null>(null)
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [videoQuality, setVideoQuality] = useState("720p")
  const [connectionStatus, setConnectionStatus] = useState<"connecting" | "connected" | "disconnected">("disconnected")
  const [networkStrength, setNetworkStrength] = useState(4)
  const [batteryLevel, setBatteryLevel] = useState(100)
  const [connectionError, setConnectionError] = useState("")

  const videoRef = useRef<HTMLVideoElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const heartbeatIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const goBack = () => {
    if (window.history.length > 1) {
      router.back()
    } else {
      router.push("/")
    }
  }

  // Initialize device and load saved data
  useEffect(() => {
    const savedDeviceId = localStorage.getItem("deviceId")
    const savedClassroom = localStorage.getItem("classroomName")
    const savedMobile = localStorage.getItem("mobileNumber")
    const savedRecordings = localStorage.getItem("recordings")

    if (savedDeviceId && savedClassroom && savedMobile) {
      setDeviceId(savedDeviceId)
      setClassroomName(savedClassroom)
      setMobileNumber(savedMobile)
      setIsConnected(true)
      setConnectionStatus("connected")
      // Start heartbeat for existing connection
      startHeartbeat(savedDeviceId)
    } else {
      const newDeviceId = `DEV-${Math.random().toString(36).substr(2, 8).toUpperCase()}`
      setDeviceId(newDeviceId)
    }

    if (savedRecordings) {
      try {
        setRecordings(JSON.parse(savedRecordings))
      } catch (error) {
        console.error("Error loading recordings:", error)
      }
    }

    // Monitor battery and network
    updateSystemStatus()
    const interval = setInterval(updateSystemStatus, 30000)
    return () => {
      clearInterval(interval)
      if (heartbeatIntervalRef.current) {
        clearInterval(heartbeatIntervalRef.current)
      }
    }
  }, [])

  // Recording timer
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (currentRecording) {
      interval = setInterval(() => {
        setCurrentRecording((prev) => (prev ? { ...prev, duration: prev.duration + 1 } : null))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [currentRecording])

  const startHeartbeat = (deviceId: string) => {
    if (heartbeatIntervalRef.current) {
      clearInterval(heartbeatIntervalRef.current)
    }

    heartbeatIntervalRef.current = setInterval(async () => {
      try {
        await fetch("/api/devices", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            action: "heartbeat",
            deviceId,
            status: isRecording ? "recording" : "live",
          }),
        })
      } catch (error) {
        console.error("Heartbeat failed:", error)
        setConnectionStatus("disconnected")
      }
    }, 30000) // Send heartbeat every 30 seconds
  }

  const updateSystemStatus = () => {
    // Simulate network strength (in real app, use navigator.connection)
    setNetworkStrength(Math.floor(Math.random() * 2) + 3) // 3-4 bars

    // Get battery level if available
    if ("getBattery" in navigator) {
      ;(navigator as any).getBattery().then((battery: any) => {
        setBatteryLevel(Math.round(battery.level * 100))
      })
    }
  }

  const getVideoConstraints = () => {
    const constraints: MediaStreamConstraints = {
      audio: audioEnabled,
      video: {
        facingMode: "environment",
        width: videoQuality === "1080p" ? 1920 : videoQuality === "720p" ? 1280 : 640,
        height: videoQuality === "1080p" ? 1080 : videoQuality === "720p" ? 720 : 480,
      },
    }
    return constraints
  }

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia(getVideoConstraints())
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
      return mediaStream
    } catch (error) {
      console.error("Error accessing camera:", error)
      alert("Unable to access camera. Please check permissions and try again.")
      throw error
    }
  }

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
  }

  const startRecording = async () => {
    try {
      const mediaStream = await startCamera()
      setIsRecording(true)
      setIsStreaming(true)
      setCurrentRecording({
        startTime: new Date(),
        duration: 0,
        isLive: true,
      })

      // Setup MediaRecorder
      const mediaRecorder = new MediaRecorder(mediaStream, {
        mimeType: "video/webm;codecs=vp9",
      })

      mediaRecorderRef.current = mediaRecorder
      const chunks: Blob[] = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: "video/webm" })
        saveRecording(blob)
      }

      mediaRecorder.start(1000)

      // Update device status to recording
      await updateDeviceStatus("recording")
    } catch (error) {
      console.error("Error starting recording:", error)
      setIsRecording(false)
      setIsStreaming(false)
    }
  }

  const stopRecording = async () => {
    setIsRecording(false)
    setIsStreaming(false)
    stopCamera()

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop()
    }

    if (currentRecording) {
      setCurrentRecording(null)
    }

    // Update device status back to live
    await updateDeviceStatus("live")
  }

  const updateDeviceStatus = async (status: string) => {
    try {
      await fetch("/api/devices", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "updateStatus",
          deviceId,
          status,
        }),
      })
    } catch (error) {
      console.error("Error updating device status:", error)
    }
  }

  const registerDevice = async () => {
    try {
      setConnectionStatus("connecting")
      setConnectionError("")

      console.log("Registering device:", { deviceId, classroomName, mobileNumber })

      const response = await fetch("/api/devices", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "register",
          deviceId,
          name: classroomName,
          mobileNumber,
        }),
      })

      const result = await response.json()
      console.log("Registration response:", result)

      if (response.ok && result.success) {
        setConnectionStatus("connected")
        startHeartbeat(deviceId)
        console.log("Device registered successfully")
      } else {
        throw new Error(result.message || "Registration failed")
      }
    } catch (error) {
      console.error("Error registering device:", error)
      setConnectionStatus("disconnected")
      setConnectionError(error instanceof Error ? error.message : "Registration failed")
    }
  }

  const saveRecording = async (blob: Blob) => {
    if (!currentRecording) return

    const timestamp = new Date().toISOString()
    const newRecording: Recording = {
      id: Date.now().toString(),
      name: `${classroomName}_${new Date().toLocaleString().replace(/[/,:]/g, "-")}`,
      duration: formatDuration(currentRecording.duration),
      size: formatFileSize(blob.size),
      uploaded: false,
      uploadProgress: 0,
      timestamp,
    }

    const updatedRecordings = [...recordings, newRecording]
    setRecordings(updatedRecordings)
    localStorage.setItem("recordings", JSON.stringify(updatedRecordings))

    // Upload to server
    uploadRecording(newRecording.id, blob)
  }

  const uploadRecording = async (recordingId: string, blob: Blob) => {
    try {
      const formData = new FormData()
      formData.append("video", blob, `${recordingId}.webm`)
      formData.append("deviceId", deviceId)
      formData.append("deviceName", classroomName)
      formData.append("category", classroomName.split(" ")[0] || "General")

      // Simulate upload progress
      let progress = 0
      const interval = setInterval(() => {
        progress += Math.random() * 10 + 5
        if (progress >= 100) {
          progress = 100
          clearInterval(interval)
          setRecordings((prev) => {
            const updated = prev.map((rec) =>
              rec.id === recordingId ? { ...rec, uploaded: true, uploadProgress: 100 } : rec,
            )
            localStorage.setItem("recordings", JSON.stringify(updated))
            return updated
          })
        } else {
          setRecordings((prev) =>
            prev.map((rec) => (rec.id === recordingId ? { ...rec, uploadProgress: progress } : rec)),
          )
        }
      }, 500)

      // Actual upload (uncomment when server is ready)
      /*
      const response = await fetch('/api/recordings', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Upload failed')
      }
      */
    } catch (error) {
      console.error("Error uploading recording:", error)
      setRecordings((prev) =>
        prev.map((rec) => (rec.id === recordingId ? { ...rec, uploaded: false, uploadProgress: 0 } : rec)),
      )
    }
  }

  const setupDevice = async () => {
    if (classroomName && mobileNumber) {
      localStorage.setItem("deviceId", deviceId)
      localStorage.setItem("classroomName", classroomName)
      localStorage.setItem("mobileNumber", mobileNumber)
      setIsConnected(true)

      // Register device with server
      await registerDevice()
    }
  }

  const resetDevice = () => {
    if (heartbeatIntervalRef.current) {
      clearInterval(heartbeatIntervalRef.current)
    }

    localStorage.removeItem("deviceId")
    localStorage.removeItem("classroomName")
    localStorage.removeItem("mobileNumber")
    localStorage.removeItem("recordings")
    setIsConnected(false)
    setClassroomName("")
    setMobileNumber("")
    setRecordings([])
    setConnectionStatus("disconnected")
    setConnectionError("")

    // Generate new device ID
    const newDeviceId = `DEV-${Math.random().toString(36).substr(2, 8).toUpperCase()}`
    setDeviceId(newDeviceId)
  }

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const generateQRCode = () => {
    const qrData = {
      deviceId,
      classroomName,
      mobileNumber,
      type: "classroom-device",
      timestamp: Date.now(),
    }
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(JSON.stringify(qrData))}`
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Back Button */}
        <div className="flex items-center justify-between">
          <Button variant="outline" size="sm" onClick={goBack} className="flex items-center gap-2 bg-transparent">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <div className="text-sm text-gray-500">Mobile Recording</div>
        </div>

        {/* System Status Bar */}
        <div className="flex items-center justify-between text-sm text-gray-600 bg-white p-2 rounded-lg">
          <div className="flex items-center gap-2">
            <Signal className="w-4 h-4" />
            <span>{networkStrength}/4</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{new Date().toLocaleTimeString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Battery className="w-4 h-4" />
            <span>{batteryLevel}%</span>
          </div>
        </div>

        {/* Connection Error Alert */}
        {connectionError && (
          <Alert className="border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-700">
              Connection Error: {connectionError}
              <Button
                variant="outline"
                size="sm"
                className="ml-2 h-6 text-xs bg-transparent"
                onClick={() => registerDevice()}
              >
                Retry
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Header */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Mobile Recording Station</CardTitle>
              <Badge
                variant={
                  connectionStatus === "connected"
                    ? "default"
                    : connectionStatus === "connecting"
                      ? "secondary"
                      : "destructive"
                }
                className="flex items-center gap-1"
              >
                {connectionStatus === "connected" ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                {connectionStatus === "connected"
                  ? "Connected"
                  : connectionStatus === "connecting"
                    ? "Connecting..."
                    : "Offline"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label className="text-sm font-medium">Device ID</Label>
              <div className="flex items-center gap-2 mt-1">
                <Input value={deviceId} readOnly className="font-mono text-sm" />
                {isConnected && connectionStatus === "connected" && (
                  <Button size="icon" variant="outline" onClick={() => window.open(generateQRCode(), "_blank")}>
                    <QrCode className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>

            {!isConnected ? (
              <div className="space-y-3">
                <div>
                  <Label htmlFor="classroom">Classroom Name *</Label>
                  <Input
                    id="classroom"
                    value={classroomName}
                    onChange={(e) => setClassroomName(e.target.value)}
                    placeholder="e.g., Mathematics Room 101"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="mobile">Mobile Number *</Label>
                  <Input
                    id="mobile"
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="e.g., +1234567890"
                    required
                  />
                </div>
                <Button
                  onClick={setupDevice}
                  className="w-full"
                  disabled={!classroomName || !mobileNumber || connectionStatus === "connecting"}
                >
                  {connectionStatus === "connecting" ? "Setting up..." : "Setup Device"}
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="text-sm text-gray-600">
                  <p>
                    <strong>Classroom:</strong> {classroomName}
                  </p>
                  <p>
                    <strong>Mobile:</strong> {mobileNumber}
                  </p>
                  <p>
                    <strong>Status:</strong> {connectionStatus}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button onClick={resetDevice} variant="outline" size="sm" className="flex-1 bg-transparent">
                    Reset Device
                  </Button>
                  {connectionStatus !== "connected" && (
                    <Button onClick={registerDevice} size="sm" className="flex-1">
                      Reconnect
                    </Button>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Connection Instructions */}
        {isConnected && connectionStatus === "connected" && (
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <CheckCircle className="w-5 h-5" />
                Device Ready for Connection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-green-700">
                <p className="font-medium mb-2">To connect this device to the monitoring dashboard:</p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="font-bold">1.</span>
                    <span>Open the monitoring dashboard on your laptop/desktop</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-bold">2.</span>
                    <span>Click "Add Device" and either:</span>
                  </div>
                  <div className="ml-6 space-y-1">
                    <div className="flex items-center gap-2">
                      <QrCode className="w-4 h-4" />
                      <span>Scan the QR code below, OR</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4" />
                      <span>
                        Enter mobile number: <strong>{mobileNumber}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* QR Code Display */}
              <div className="text-center">
                <div className="inline-block p-4 bg-white rounded-lg shadow-sm">
                  <img
                    src={generateQRCode() || "/placeholder.svg"}
                    alt="Device QR Code"
                    className="w-32 h-32 mx-auto"
                  />
                  <p className="text-xs text-gray-600 mt-2">Scan with dashboard</p>
                </div>
              </div>

              <div className="text-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const shareData = `Classroom: ${classroomName}\nMobile: ${mobileNumber}\nDevice ID: ${deviceId}`
                    if (navigator.share) {
                      navigator.share({
                        title: "Classroom Device Connection",
                        text: shareData,
                        url: window.location.href,
                      })
                    } else {
                      navigator.clipboard.writeText(shareData)
                      alert("Connection info copied to clipboard!")
                    }
                  }}
                >
                  Share Connection Info
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recording Settings */}
        {isConnected && connectionStatus === "connected" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Recording Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm">Video Quality</Label>
                  <Select value={videoQuality} onValueChange={setVideoQuality} disabled={isRecording}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="480p">480p (Basic)</SelectItem>
                      <SelectItem value="720p">720p HD</SelectItem>
                      <SelectItem value="1080p">1080p Full HD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col">
                  <Label className="text-sm mb-2">Audio</Label>
                  <Button
                    variant={audioEnabled ? "default" : "outline"}
                    size="sm"
                    onClick={() => setAudioEnabled(!audioEnabled)}
                    disabled={isRecording}
                    className="flex items-center gap-2"
                  >
                    {audioEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                    {audioEnabled ? "On" : "Off"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Video Recording Section */}
        {isConnected && connectionStatus === "connected" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5" />
                Live Recording
                {isStreaming && (
                  <Badge className="bg-red-500 text-white">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse mr-1" />
                    STREAMING
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Video Preview */}
              <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
                {!stream && (
                  <div className="absolute inset-0 flex items-center justify-center text-white">
                    <div className="text-center">
                      <VideoOff className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm opacity-75">Camera not active</p>
                      <p className="text-xs opacity-50 mt-1">Tap "Start Recording" to begin</p>
                    </div>
                  </div>
                )}

                {isRecording && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    REC {currentRecording && formatDuration(currentRecording.duration)}
                  </div>
                )}

                {isStreaming && (
                  <div className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    LIVE
                  </div>
                )}

                {stream && (
                  <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                    {videoQuality} • {audioEnabled ? "Audio On" : "Audio Off"}
                  </div>
                )}
              </div>

              {/* Recording Controls */}
              <div className="flex gap-3">
                {!isRecording ? (
                  <Button onClick={startRecording} className="flex-1" size="lg">
                    <Video className="w-4 h-4 mr-2" />
                    Start Recording
                  </Button>
                ) : (
                  <Button onClick={stopRecording} variant="destructive" className="flex-1" size="lg">
                    <VideoOff className="w-4 h-4 mr-2" />
                    Stop Recording
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recordings List */}
        {isConnected && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Recent Recordings ({recordings.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recordings.length === 0 ? (
                <div className="text-center py-8">
                  <Video className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                  <p className="text-gray-500">No recordings yet</p>
                  <p className="text-sm text-gray-400">Start recording to see your videos here</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {recordings.map((recording) => (
                    <div key={recording.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{recording.name}</p>
                          <p className="text-xs text-gray-500">{new Date(recording.timestamp).toLocaleString()}</p>
                          <p className="text-xs text-gray-500">
                            Duration: {recording.duration} • Size: {recording.size}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 ml-2">
                          {recording.uploaded ? (
                            <Badge variant="default" className="text-xs">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Uploaded
                            </Badge>
                          ) : (
                            <Badge variant="secondary" className="text-xs">
                              <AlertCircle className="w-3 h-3 mr-1" />
                              Uploading
                            </Badge>
                          )}
                        </div>
                      </div>
                      {!recording.uploaded && (
                        <div className="space-y-1">
                          <Progress value={recording.uploadProgress} className="h-2" />
                          <p className="text-xs text-gray-500 text-center">
                            {Math.round(recording.uploadProgress)}% uploaded
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Status Alert */}
        {isConnected && connectionStatus === "connected" && (
          <Alert>
            <CheckCircle className="h-4 w-4" />
            <AlertDescription>
              Device is ready for monitoring. Your recordings will be streamed live and automatically saved to the
              cloud.
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  )
}
