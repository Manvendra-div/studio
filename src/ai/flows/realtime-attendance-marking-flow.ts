'use server';
/**
 * @fileOverview This file defines a Genkit flow for simulating real-time student face recognition
 * and providing student details for attendance marking using an LLM.
 *
 * - realtimeAttendanceMarking - A function that simulates face recognition and returns student data.
 * - RealtimeAttendanceMarkingInput - The input type for the flow.
 * - RealtimeAttendanceMarkingOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Simulate a student data structure that would be fetched from the backend.
const StudentDataSchema = z.object({
  _id: z.string().describe('The unique ID of the student.'),
  name: z.string().describe('The full name of the student.'),
  rollNo: z.string().describe('The roll number of the student.'),
});
type StudentData = z.infer<typeof StudentDataSchema>;

const RealtimeAttendanceMarkingInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a student's face, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  sessionId: z.string().describe('The ID of the active attendance session.'),
});
export type RealtimeAttendanceMarkingInput = z.infer<typeof RealtimeAttendanceMarkingInputSchema>;

const RealtimeAttendanceMarkingOutputSchema = z.object({
  studentId: z.string().describe('The unique ID of the recognized student.'),
  studentName: z.string().describe('The name of the recognized student.'),
  rollNo: z.string().describe('The roll number of the recognized student.'),
  confidence: z.number().min(0).max(1).describe('The simulated recognition confidence (0 to 1).'),
});
export type RealtimeAttendanceMarkingOutput = z.infer<typeof RealtimeAttendanceMarkingOutputSchema>;

// Input for the prompt will include the photo and the list of students.
const RecognitionPromptInputSchema = z.object({
  photoDataUri: z.string().describe("The data URI of the student's face photo."),
  students: z.array(StudentDataSchema).describe('A list of active students to choose from.'),
});

// Function to simulate fetching students from a backend (e.g., an API call).
async function getSimulatedStudents(): Promise<StudentData[]> {
  // In a real application, this would be an actual API call to fetch student data.
  // For this simulation, a hardcoded list of students is returned.
  await new Promise(resolve => setTimeout(resolve, 100)); // Simulate network delay
  return [
    { _id: '65e6d6c4a8f9c1b7d3e0f2g1', name: 'Alice Wonderland', rollNo: 'CS001' },
    { _id: '65e6d6c4a8f9c1b7d3e0f2g2', name: 'Bob The Builder', rollNo: 'IT002' },
    { _id: '65e6d6c4a8f9c1b7d3e0f2g3', name: 'Charlie Chaplin', rollNo: 'EC003' },
    { _id: '65e6d6c4a8f9c1b7d3e0f2g4', name: 'Diana Prince', rollNo: 'ME004' },
    { _id: '65e6d6c4a8f9c1b7d3e0f2g5', name: 'Eve Harrington', rollNo: 'CE005' },
    { _id: '65e6d6c4a8f9c1b7d3e0f2g6', name: 'Frankenstein', rollNo: 'CS006' },
  ];
}

// Define a Genkit prompt that uses an LLM to simulate student recognition.
const recognitionPrompt = ai.definePrompt({
  name: 'realtimeRecognitionPrompt',
  input: { schema: RecognitionPromptInputSchema },
  output: { schema: RealtimeAttendanceMarkingOutputSchema },
  prompt: `You are a highly accurate face recognition AI for a biometric attendance system.
The user will provide a snapshot of a person's face and a list of active students.
Your task is to identify one student from the provided list that matches the face in the photo.
If you cannot confidently match the face to any student, you should still select one student randomly from the list.
After selecting a student, generate a simulated confidence score for this recognition between 0.70 and 0.95.

Here is the list of active students:
{{#each students}}
- ID: {{_id}}, Name: {{name}}, Roll No: {{rollNo}}
{{/each}}

Photo: {{media url=photoDataUri}}

Please provide the output in JSON format, ensuring it strictly adheres to the RealtimeAttendanceMarkingOutputSchema:
{{jsonSchema RealtimeAttendanceMarkingOutputSchema}}
`,
});

// Define the Genkit flow for real-time attendance marking simulation.
const realtimeAttendanceMarkingFlow = ai.defineFlow(
  {
    name: 'realtimeAttendanceMarkingFlow',
    inputSchema: RealtimeAttendanceMarkingInputSchema,
    outputSchema: RealtimeAttendanceMarkingOutputSchema,
  },
  async (input) => {
    // 1. Fetch the list of simulated students from a hypothetical backend.
    const students = await getSimulatedStudents();

    if (students.length === 0) {
      throw new Error('No students available for recognition simulation.');
    }

    // 2. Prepare the input for the LLM prompt, including the photo and student list.
    const promptInput = {
      photoDataUri: input.photoDataUri,
      students: students,
    };

    // 3. Call the LLM (via the defined prompt) to simulate student recognition.
    const { output } = await recognitionPrompt(promptInput);

    if (!output) {
      throw new Error('Failed to simulate student recognition via LLM. No output received.');
    }

    // The LLM is instructed to return data matching RealtimeAttendanceMarkingOutputSchema.
    return output;
  }
);

/**
 * Simulates real-time student face recognition from a webcam feed and returns the recognized
 * student's details and a simulated confidence score.
 * @param input - The input containing the photo data URI and session ID.
 * @returns The recognized student's ID, name, roll number, and simulated confidence.
 */
export async function realtimeAttendanceMarking(
  input: RealtimeAttendanceMarkingInput
): Promise<RealtimeAttendanceMarkingOutput> {
  return realtimeAttendanceMarkingFlow(input);
}
