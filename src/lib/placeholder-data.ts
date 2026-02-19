import { Student, Session, AttendanceRecord, RecognitionResult } from "./definitions";

export const STUDENTS: Student[] = [
    { id: '1', name: 'Alice Wonderland', rollNo: 'CS001', department: 'CS', year: 3, section: 'A', isActive: true, enrolledAt: '2022-08-01', attendancePercentage: 92 },
    { id: '2', name: 'Bob The Builder', rollNo: 'IT002', department: 'IT', year: 2, section: 'B', isActive: true, enrolledAt: '2023-08-15', attendancePercentage: 78 },
    { id: '3', name: 'Charlie Chaplin', rollNo: 'EC003', department: 'EC', year: 4, section: 'A', isActive: true, enrolledAt: '2021-07-20', attendancePercentage: 85 },
    { id: '4', name: 'Diana Prince', rollNo: 'ME004', department: 'ME', year: 1, section: 'C', isActive: true, enrolledAt: '2024-08-01', attendancePercentage: 98 },
    { id: '5', name: 'Eve Harrington', rollNo: 'CE005', department: 'CE', year: 3, section: 'B', isActive: false, enrolledAt: '2022-08-05', attendancePercentage: 45 },
    { id: '6', name: 'Frankenstein', rollNo: 'CS006', department: 'CS', year: 2, section: 'A', isActive: true, enrolledAt: '2023-08-20', attendancePercentage: 65 },
    { id: '7', name: 'Grace Kelly', rollNo: 'IT007', department: 'IT', year: 4, section: 'C', isActive: true, enrolledAt: '2021-07-22', attendancePercentage: 91 },
    { id: '8', name: 'Harry Potter', rollNo: 'CS008', department: 'CS', year: 1, section: 'B', isActive: true, enrolledAt: '2024-08-01', attendancePercentage: 88 },
    { id: '9', name: 'Indiana Jones', rollNo: 'ME009', department: 'ME', year: 3, section: 'A', isActive: true, enrolledAt: '2022-08-10', attendancePercentage: 55 },
    { id: '10', name: 'Jack Sparrow', rollNo: 'CS010', department: 'CS', year: 4, section: 'B', isActive: true, enrolledAt: '2021-07-25', attendancePercentage: 89 },
    { id: '11', name: 'Kyle Reese', rollNo: 'EC011', department: 'EC', year: 2, section: 'A', isActive: true, enrolledAt: '2023-08-18', attendancePercentage: 95 },
    { id: '12', name: 'Lara Croft', rollNo: 'CS012', department: 'CS', year: 3, section: 'C', isActive: true, enrolledAt: '2022-08-02', attendancePercentage: 72 },
    { id: '13', name: 'Max Rockatansky', rollNo: 'IT013', department: 'IT', year: 1, section: 'A', isActive: true, enrolledAt: '2024-08-03', attendancePercentage: 99 },
    { id: '14', name: 'Neo', rollNo: 'CS014', department: 'CS', year: 2, section: 'B', isActive: true, enrolledAt: '2023-08-21', attendancePercentage: 81 },
    { id: '15', name: 'Optimus Prime', rollNo: 'ME015', department: 'ME', year: 4, section: 'A', isActive: false, enrolledAt: '2021-07-30', attendancePercentage: 93 },
];

export const SESSIONS: Session[] = [
    { id: '1', sessionId: 'SESS-20240728-CS-A', startedAt: '2024-07-28T09:00:00Z', endedAt: '2024-07-28T10:00:00Z', markedBy: 'Teacher One', department: 'CS', totalPresent: 28, status: 'closed', duration: '1h 0m' },
    { id: '2', sessionId: 'SESS-20240728-IT-B', startedAt: '2024-07-28T11:00:00Z', endedAt: '2024-07-28T12:00:00Z', markedBy: 'Teacher Two', department: 'IT', totalPresent: 35, status: 'closed', duration: '1h 0m' },
    { id: '3', sessionId: 'SESS-20240727-EC-A', startedAt: '2024-07-27T14:00:00Z', endedAt: '2024-07-27T15:30:00Z', markedBy: 'Teacher Three', department: 'EC', totalPresent: 22, status: 'closed', duration: '1h 30m' },
    { id: '4', sessionId: 'SESS-20240729-ME-C', startedAt: '2024-07-29T10:00:00Z', markedBy: 'Teacher One', department: 'ME', totalPresent: 12, status: 'active', duration: '45m' },
    { id: '5', sessionId: 'SESS-20240726-CE-B', startedAt: '2024-07-26T13:00:00Z', endedAt: '2024-07-26T14:00:00Z', markedBy: 'Teacher Two', department: 'CE', totalPresent: 18, status: 'closed', duration: '1h 0m' },
];

export const ATTENDANCE_RECORDS: AttendanceRecord[] = [
    { id: '1', studentId: '1', studentName: 'Alice Wonderland', rollNo: 'CS001', department: 'CS', date: '2024-07-28', time: '09:02:15', status: 'present', sessionId: 'SESS-20240728-CS-A', markedBy: '101', confidence: 0.95 },
    { id: '2', studentId: '2', studentName: 'Bob The Builder', rollNo: 'IT002', department: 'IT', date: '2024-07-28', time: '11:05:30', status: 'late', sessionId: 'SESS-20240728-IT-B', markedBy: '102', confidence: 0.88 },
    { id: '3', studentId: '3', studentName: 'Charlie Chaplin', rollNo: 'EC003', department: 'EC', date: '2024-07-27', time: '14:01:05', status: 'present', sessionId: 'SESS-20240727-EC-A', markedBy: '103', confidence: 0.99 },
    { id: '4', studentId: '4', studentName: 'Diana Prince', rollNo: 'ME004', department: 'ME', date: '2024-07-29', time: '10:03:45', status: 'present', sessionId: 'SESS-20240729-ME-C', markedBy: '101', confidence: 0.92 },
    { id: '5', studentId: '6', studentName: 'Frankenstein', rollNo: 'CS006', department: 'CS', date: '2024-07-28', time: '09:04:11', status: 'present', sessionId: 'SESS-20240728-CS-A', markedBy: '101', confidence: 0.78 },
    { id: '6', studentId: '7', studentName: 'Grace Kelly', rollNo: 'IT007', department: 'IT', date: '2024-07-28', time: '11:10:00', status: 'absent', sessionId: 'SESS-20240728-IT-B', markedBy: '102' },
];

export const MOCK_RECOGNITIONS: RecognitionResult[] = [
    { studentId: '1', studentName: 'Alice Wonderland', rollNo: 'CS001', confidence: 0.94, timestamp: new Date().toISOString() },
    { studentId: '8', studentName: 'Harry Potter', rollNo: 'CS008', confidence: 0.89, timestamp: new Date().toISOString() },
    { studentId: '10', studentName: 'Jack Sparrow', rollNo: 'CS010', confidence: 0.97, timestamp: new Date().toISOString() },
    { studentId: '14', studentName: 'Neo', rollNo: 'CS014', confidence: 0.91, timestamp: new Date().toISOString() },
];
