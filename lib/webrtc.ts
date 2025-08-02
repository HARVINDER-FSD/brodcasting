"use client"

export class WebRTCManager {
  private peerConnection: RTCPeerConnection | null = null
  private localStream: MediaStream | null = null
  private remoteStream: MediaStream | null = null
  private deviceId: string
  private isInitiator: boolean

  constructor(deviceId: string, isInitiator = false) {
    this.deviceId = deviceId
    this.isInitiator = isInitiator
    this.setupPeerConnection()
  }

  private setupPeerConnection() {
    const configuration: RTCConfiguration = {
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }],
    }

    this.peerConnection = new RTCPeerConnection(configuration)

    this.peerConnection.onicecandidate = (event) => {
      if (event.candidate) {
        this.sendSignalingMessage({
          type: "candidate",
          candidate: event.candidate,
          deviceId: this.deviceId,
        })
      }
    }

    this.peerConnection.ontrack = (event) => {
      this.remoteStream = event.streams[0]
      this.onRemoteStream?.(this.remoteStream)
    }

    this.peerConnection.onconnectionstatechange = () => {
      console.log("Connection state:", this.peerConnection?.connectionState)
      this.onConnectionStateChange?.(this.peerConnection?.connectionState || "closed")
    }
  }

  async startLocalStream(constraints: MediaStreamConstraints = { video: true, audio: true }) {
    try {
      this.localStream = await navigator.mediaDevices.getUserMedia(constraints)

      if (this.peerConnection) {
        this.localStream.getTracks().forEach((track) => {
          this.peerConnection?.addTrack(track, this.localStream!)
        })
      }

      this.onLocalStream?.(this.localStream)
      return this.localStream
    } catch (error) {
      console.error("Error accessing media devices:", error)
      throw error
    }
  }

  async createOffer() {
    if (!this.peerConnection) return

    try {
      const offer = await this.peerConnection.createOffer()
      await this.peerConnection.setLocalDescription(offer)

      this.sendSignalingMessage({
        type: "offer",
        offer: offer,
        deviceId: this.deviceId,
      })
    } catch (error) {
      console.error("Error creating offer:", error)
    }
  }

  async handleOffer(offer: RTCSessionDescriptionInit) {
    if (!this.peerConnection) return

    try {
      await this.peerConnection.setRemoteDescription(offer)
      const answer = await this.peerConnection.createAnswer()
      await this.peerConnection.setLocalDescription(answer)

      this.sendSignalingMessage({
        type: "answer",
        answer: answer,
        deviceId: this.deviceId,
      })
    } catch (error) {
      console.error("Error handling offer:", error)
    }
  }

  async handleAnswer(answer: RTCSessionDescriptionInit) {
    if (!this.peerConnection) return

    try {
      await this.peerConnection.setRemoteDescription(answer)
    } catch (error) {
      console.error("Error handling answer:", error)
    }
  }

  async handleCandidate(candidate: RTCIceCandidateInit) {
    if (!this.peerConnection) return

    try {
      await this.peerConnection.addIceCandidate(candidate)
    } catch (error) {
      console.error("Error handling candidate:", error)
    }
  }

  private async sendSignalingMessage(message: any) {
    try {
      await fetch("/api/stream", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(message),
      })
    } catch (error) {
      console.error("Error sending signaling message:", error)
    }
  }

  stopLocalStream() {
    if (this.localStream) {
      this.localStream.getTracks().forEach((track) => track.stop())
      this.localStream = null
    }
  }

  close() {
    this.stopLocalStream()
    if (this.peerConnection) {
      this.peerConnection.close()
      this.peerConnection = null
    }
  }

  // Event handlers (to be set by the consumer)
  onLocalStream?: (stream: MediaStream) => void
  onRemoteStream?: (stream: MediaStream) => void
  onConnectionStateChange?: (state: string) => void
}
