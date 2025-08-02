"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Monitor, Video, Users, Settings, Play, Download, Eye, Plus, Trash2, Search, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

interface Classroom {
  id: string
  name: string
  status: "online" | "offline" | "recording"
  lastSeen: string
  recordingCount: number
}

interface Recording {
  id: string
  classroomId: string
  classroomName: string
  timestamp: string
  duration: string
  size: string
  thumbnail: string
}

export default function AdminDashboard() {
  const router = useRouter()
  const [selectedClassroom, setSelectedClassroom] = useState<string | null>(null)
  const [classrooms, setClassrooms] = useState<Classroom[]>([
    {
      id: "CR-A1B2C3D4",
      name: "Mathematics - Room 101",
      status: "recording",
      lastSeen: "2 minutes ago",
      recordingCount: 12,
    },
    {
      id: "CR-E5F6G7H8",
      name: "Science Lab - Room 205",
      status: "online",
      lastSeen: "5 minutes ago",
      recordingCount: 8,
    },
    {
      id: "CR-I9J0K1L2",
      name: "English - Room 103",
      status: "offline",
      lastSeen: "1 hour ago",
      recordingCount: 15,
    },
  ])

  const [recordings, setRecordings] = useState<Recording[]>([
    {
      id: "1",
      classroomId: "CR-A1B2C3D4",
      classroomName: "Mathematics - Room 101",
      timestamp: "2024-01-15 10:30 AM",
      duration: "45:32",
      size: "2.1 GB",
      thumbnail: "/placeholder.svg?height=120&width=160",
    },
    {
      id: "2",
      classroomId: "CR-E5F6G7H8",
      classroomName: "Science Lab - Room 205",
      timestamp: "2024-01-15 09:15 AM",
      duration: "38:45",
      size: "1.8 GB",
      thumbnail: "/placeholder.svg?height=120&width=160",
    },
    {
      id: "3",
      classroomId: "CR-I9J0K1L2",
      classroomName: "English - Room 103",
      timestamp: "2024-01-14 02:20 PM",
      duration: "42:18",
      size: "1.9 GB",
      thumbnail: "/placeholder.svg?height=120&width=160",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [newClassroomId, setNewClassroomId] = useState("")

  const goBack = () => {
    if (window.history.length > 1) {
      router.back()
    } else {
      router.push("/")
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "recording":
        return "bg-red-500"
      case "online":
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
        return <Badge className="bg-red-500">Recording</Badge>
      case "online":
        return <Badge className="bg-green-500">Online</Badge>
      case "offline":
        return <Badge variant="secondary">Offline</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const addClassroom = () => {
    if (newClassroomId.trim()) {
      const newClassroom: Classroom = {
        id: newClassroomId,
        name: `Classroom - ${newClassroomId}`,
        status: "online",
        lastSeen: "Just now",
        recordingCount: 0,
      }
      setClassrooms((prev) => [...prev, newClassroom])
      setNewClassroomId("")
    }
  }

  const removeClassroom = (id: string) => {
    setClassrooms((prev) => prev.filter((c) => c.id !== id))
    if (selectedClassroom === id) {
      setSelectedClassroom(null)
    }
  }

  const filteredRecordings = recordings.filter(
    (recording) =>
      recording.classroomName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recording.timestamp.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" onClick={goBack} className="flex items-center gap-2 bg-transparent">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
              <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                {classrooms.length} Classrooms
              </Badge>
              <Badge variant="outline" className="flex items-center gap-2">
                <Video className="w-4 h-4" />
                {recordings.length} Recordings
              </Badge>
            </div>
          </div>
        </div>
      </div>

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
            <TabsTrigger value="manage" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Manage Classrooms
            </TabsTrigger>
          </TabsList>

          {/* Live Monitoring Tab */}
          <TabsContent value="live" className="space-y-6">
            <div className="grid lg:grid-cols-4 gap-6">
              {/* Classroom List */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Connected Classrooms</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {classrooms.map((classroom) => (
                      <div
                        key={classroom.id}
                        className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedClassroom === classroom.id
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => setSelectedClassroom(classroom.id)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${getStatusColor(classroom.status)}`} />
                            <span className="font-medium text-sm">{classroom.name}</span>
                          </div>
                        </div>
                        <div className="text-xs text-gray-500">
                          <p>ID: {classroom.id}</p>
                          <p>Last seen: {classroom.lastSeen}</p>
                        </div>
                        <div className="mt-2">{getStatusBadge(classroom.status)}</div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Live Feed */}
              <div className="lg:col-span-3">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="w-5 h-5" />
                      {selectedClassroom
                        ? classrooms.find((c) => c.id === selectedClassroom)?.name
                        : "Select a classroom to view live feed"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                      {selectedClassroom ? (
                        <div className="w-full h-full flex items-center justify-center">
                          <img
                            src="/placeholder.svg?height=400&width=600"
                            alt="Live classroom feed"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                            LIVE
                          </div>
                        </div>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white">
                          <div className="text-center">
                            <Monitor className="w-16 h-16 mx-auto mb-4 opacity-50" />
                            <p className="text-lg opacity-75">Select a classroom to start monitoring</p>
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
                  placeholder="Search recordings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecordings.map((recording) => (
                <Card key={recording.id} className="overflow-hidden">
                  <div className="relative">
                    <img
                      src={recording.thumbnail || "/placeholder.svg"}
                      alt="Recording thumbnail"
                      className="w-full h-40 object-cover"
                    />
                    <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
                      {recording.duration}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-medium mb-2">{recording.classroomName}</h3>
                    <div className="text-sm text-gray-500 space-y-1">
                      <p>Recorded: {recording.timestamp}</p>
                      <p>Size: {recording.size}</p>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" className="flex-1">
                        <Play className="w-4 h-4 mr-1" />
                        Play
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Manage Classrooms Tab */}
          <TabsContent value="manage" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Add New Classroom</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-3">
                  <Input
                    placeholder="Enter Classroom ID (e.g., CR-A1B2C3D4)"
                    value={newClassroomId}
                    onChange={(e) => setNewClassroomId(e.target.value)}
                    className="flex-1"
                  />
                  <Button onClick={addClassroom}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Classroom
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Connected Classrooms</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {classrooms.map((classroom) => (
                    <div key={classroom.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(classroom.status)}`} />
                        <div>
                          <h3 className="font-medium">{classroom.name}</h3>
                          <p className="text-sm text-gray-500">ID: {classroom.id}</p>
                          <p className="text-sm text-gray-500">Last seen: {classroom.lastSeen}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {getStatusBadge(classroom.status)}
                        <Badge variant="outline">{classroom.recordingCount} recordings</Badge>
                        <Button size="sm" variant="destructive" onClick={() => removeClassroom(classroom.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
