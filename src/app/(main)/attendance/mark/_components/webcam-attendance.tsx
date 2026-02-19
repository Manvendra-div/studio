'use client';

import { realtimeAttendanceMarking } from "@/ai/flows/realtime-attendance-marking-flow";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { RecognitionResult } from "@/lib/definitions";
import { Camera, CameraOff, Loader2, Play, Square, Timer } from "lucide-react";
import React, { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

function getInitials(name: string) {
    return name.split(' ').map(n => n[0]).join('');
}

export default function WebcamAttendance() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isCameraOn, setIsCameraOn] = useState(false);
    const [cameraError, setCameraError] = useState<string | null>(null);
    const [isSessionActive, setIsSessionActive] = useState(false);
    const [recognizedStudents, setRecognizedStudents] = useState<RecognitionResult[]>([]);
    const [unknownFaces, setUnknownFaces] = useState(0);
    const [sessionId, setSessionId] = useState<string | null>(null);
    const [sessionTime, setSessionTime] = useState(0);

    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    useEffect(() => {
        if (isSessionActive) {
            const timer = setInterval(() => {
                setSessionTime(prevTime => prevTime + 1);
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [isSessionActive]);
    
    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
        const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${h}:${m}:${s}`;
    };

    const toggleCamera = async () => {
        if (isCameraOn) {
            const stream = videoRef.current?.srcObject as MediaStream;
            stream?.getTracks().forEach(track => track.stop());
            setIsCameraOn(false);
        } else {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720 } });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
                setIsCameraOn(true);
                setCameraError(null);
            } catch (err) {
                console.error("Error accessing camera:", err);
                setCameraError("Camera access denied. Please allow camera permissions in your browser settings.");
                setIsCameraOn(false);
            }
        }
    };

    const startSession = () => {
        const newSessionId = `SESS-${format(new Date(), 'yyyyMMdd-HHmmss')}`;
        setSessionId(newSessionId);
        setIsSessionActive(true);
        setRecognizedStudents([]);
        setUnknownFaces(0);
        setSessionTime(0);
        toast({ title: "Session Started", description: `Session ID: ${newSessionId}` });
    };
    
    const endSession = () => {
        setIsSessionActive(false);
        toast({ title: "Session Ended", description: `A total of ${recognizedStudents.length} students were marked.` });
    };

    const handleCaptureAndRecognize = useCallback(() => {
        if (!isSessionActive || isPending) return;

        startTransition(async () => {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            if (video && canvas && sessionId) {
                const context = canvas.getContext('2d');
                if (context) {
                    canvas.width = video.videoWidth;
                    canvas.height = video.videoHeight;
                    context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
                    const photoDataUri = canvas.toDataURL('image/jpeg');

                    try {
                        const result = await realtimeAttendanceMarking({ photoDataUri, sessionId });
                        
                        // Simulate unknown face
                        if (Math.random() > 0.9) {
                            setUnknownFaces(prev => prev + 1);
                            toast({ title: "Unknown Face Detected", variant: "destructive" });
                            return;
                        }

                        if (result && !recognizedStudents.some(s => s.studentId === result.studentId)) {
                            const newRecognition: RecognitionResult = {
                                ...result,
                                timestamp: new Date().toISOString()
                            };
                            setRecognizedStudents(prev => [newRecognition, ...prev]);
                            toast({
                                title: "Attendance Marked",
                                description: `${result.studentName} (${result.rollNo}) marked as present.`,
                            });
                        } else if(result) {
                            toast({
                                title: "Already Marked",
                                description: `${result.studentName} is already marked present in this session.`,
                                variant: 'default'
                            });
                        }
                    } catch (error) {
                        console.error("Recognition failed", error);
                        toast({ title: "Recognition Failed", description: "Could not identify the student.", variant: "destructive" });
                    }
                }
            }
        });
    }, [isSessionActive, sessionId, isPending, toast, recognizedStudents]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Live Recognition</CardTitle>
                        <CardDescription>Point the camera towards students to mark their attendance.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="relative aspect-video bg-black rounded-lg overflow-hidden border">
                            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                            {!isCameraOn && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white">
                                    <CameraOff className="w-16 h-16 mb-4" />
                                    <p>{cameraError || "Camera is off"}</p>
                                </div>
                            )}
                            {isPending && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                    <Loader2 className="w-12 h-12 text-white animate-spin" />
                                </div>
                            )}
                            <div className="absolute top-4 left-4 flex items-center gap-2">
                                <Badge variant={isSessionActive ? "destructive" : "secondary"}>
                                    {isSessionActive ? "SESSION ACTIVE" : "SESSION INACTIVE"}
                                </Badge>
                                {isSessionActive && (
                                    <Badge variant="outline" className="bg-background/80 flex items-center gap-2">
                                        <Timer className="w-4 h-4"/>
                                        <span>{formatTime(sessionTime)}</span>
                                    </Badge>
                                )}
                            </div>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                            <Button onClick={toggleCamera} variant="outline">
                                <Camera className="mr-2 h-4 w-4" />
                                {isCameraOn ? "Turn Camera Off" : "Turn Camera On"}
                            </Button>
                            {!isSessionActive ? (
                                <Button onClick={startSession} disabled={!isCameraOn}>
                                    <Play className="mr-2 h-4 w-4" />
                                    Start Session
                                </Button>
                            ) : (
                                <Button onClick={endSession} variant="destructive">
                                    <Square className="mr-2 h-4 w-4" />
                                    End Session
                                </Button>
                            )}
                            <Button onClick={handleCaptureAndRecognize} disabled={!isSessionActive || isPending} className="flex-grow sm:flex-grow-0">
                                {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Camera className="mr-2 h-4 w-4" />}
                                Capture & Recognise
                            </Button>
                        </div>
                        <canvas ref={canvasRef} className="hidden"></canvas>
                    </CardContent>
                </Card>
            </div>
            <div>
                <Card>
                    <CardHeader>
                        <CardTitle>Session Attendance</CardTitle>
                        <div className="flex justify-between items-center text-sm text-muted-foreground">
                            <span>Recognised: {recognizedStudents.length}</span>
                            <span>Unknown: {unknownFaces}</span>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2">
                            {recognizedStudents.length > 0 ? (
                                recognizedStudents.map(student => (
                                    <div key={student.studentId} className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarFallback>{getInitials(student.studentName)}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <p className="font-medium text-sm">{student.studentName}</p>
                                            <p className="text-xs text-muted-foreground">{student.rollNo}</p>
                                        </div>
                                        <div className="text-right">
                                            <Badge variant="outline" className="text-status-present border-status-present">{Math.round(student.confidence * 100)}%</Badge>
                                            <p className="text-xs text-muted-foreground mt-1">{format(new Date(student.timestamp), 'HH:mm:ss')}</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8 text-muted-foreground">
                                    <p>Start capturing to see results.</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
