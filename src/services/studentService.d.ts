import type { Student } from "@/store/libraryStore";

type StudentInput = Omit<Student, "id"> & {
  password?: string;
};

export function getStudents(): Promise<Student[]>;
export function getStudentById(id: string): Promise<Student | undefined>;
export function createStudent(payload: StudentInput): Promise<Student>;
export function updateStudent(
  id: string,
  payload: Partial<StudentInput>,
): Promise<Student>;
export function deleteStudent(id: string): Promise<{ id: string }>;
