import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

// Students table - stores student information
export const students = sqliteTable("students", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  dateOfBirth: text("date_of_birth"),
  address: text("address"),
  enrollmentDate: integer("enrollment_date", { mode: "timestamp" }).$defaultFn(() => new Date()),
  status: text("status").notNull().default("active"), // active, inactive, graduated
  academicLevel: text("academic_level"), // e.g., "Freshman", "Sophomore", etc.
  gpa: text("gpa"), // stored as text to handle decimal precision
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Documents table - stores document metadata
export const documents = sqliteTable("documents", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  studentId: integer("student_id").notNull().references(() => students.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  fileName: text("file_name").notNull(),
  fileType: text("file_type").notNull(), // pdf, docx, jpg, etc.
  fileSize: integer("file_size"), // in bytes
  fileUrl: text("file_url").notNull(), // storage path or URL
  category: text("category").notNull(), // academic, personal, administrative, etc.
  uploadedBy: text("uploaded_by"), // user who uploaded
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Users table - for authentication and permissions
export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(), // hashed password
  role: text("role").notNull().default("user"), // admin, teacher, staff, user
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Document permissions table - controls access to documents
export const documentPermissions = sqliteTable("document_permissions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  documentId: integer("document_id").notNull().references(() => documents.id, { onDelete: "cascade" }),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  permission: text("permission").notNull(), // read, write, delete
  grantedAt: integer("granted_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Academic records table - for performance tracking
export const academicRecords = sqliteTable("academic_records", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  studentId: integer("student_id").notNull().references(() => students.id, { onDelete: "cascade" }),
  semester: text("semester").notNull(),
  year: integer("year").notNull(),
  courseName: text("course_name").notNull(),
  courseCode: text("course_code"),
  grade: text("grade"),
  credits: integer("credits"),
  instructor: text("instructor"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Enrollments table - for managing student enrollments
export const enrollments = sqliteTable("enrollments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  studentId: integer("student_id").notNull().references(() => students.id, { onDelete: "cascade" }),
  programName: text("program_name").notNull(),
  enrollmentStatus: text("enrollment_status").notNull().default("enrolled"), // enrolled, completed, withdrawn
  startDate: integer("start_date", { mode: "timestamp" }).notNull(),
  endDate: integer("end_date", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});
