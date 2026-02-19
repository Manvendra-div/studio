export type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'teacher' | 'student';
  department?: string;
  avatarUrl?: string;
};

export type Student = {
  id: string;
  name: string;
  rollNo: string;
  email?: string;
  department: 'CS' | 'IT' | 'EC' | 'ME' | 'CE';
  year: 1 | 2 | 3 | 4;
  section: string;
  photoFilename?: string;
  enrolledAt: string;
  isActive: boolean;
  attendancePercentage?: number;
};

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'unknown';

export type AttendanceRecord = {
  id: string;
  studentId: string;
  studentName: string;
  rollNo: string;
  department: 'CS' | 'IT' | 'EC' | 'ME' | 'CE';
  date: string; // YYYY-MM-DD
  time: string; // HH:MM:SS
  status: AttendanceStatus;
  sessionId: string;
  markedBy: string; // User ID
  confidence?: number;
};

export type Session = {
  id: string;
  sessionId: string;
  startedAt: string;
  endedAt?: string;
  markedBy: string; // User name
  department: string;
  totalPresent: number;
  status: 'active' | 'closed';
  duration?: string;
};

export type UnknownFace = {
    id: string;
    timestamp: string;
    snapshotFilename: string;
    sessionId: string;
    reviewed: boolean;
    flagged: boolean;
    notes?: string;
}

export type StatCardData = {
    title: string;
    value: string;
    icon: React.ElementType;
    change?: string;
    description: string;
};

export type RecognitionResult = {
  studentId: string;
  studentName: string;
  rollNo: string;
  confidence: number;
  timestamp: string;
};
