export type Role = 'SUPER_ADMIN' | 'DEPARTMENT_MANAGER' | 'EMPLOYEE';

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface User {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: Role;
  isActive: boolean;
  organizationId: string;
  departmentId?: string;
  organization?: Organization;
  department?: Department;
  createdAt: string;
}

export interface Organization {
  id: string;
  name: string;
  nameHe: string;
  logo?: string;
  createdAt: string;
}

export interface Department {
  id: string;
  name: string;
  nameHe: string;
  description?: string;
  color?: string;
  organizationId: string;
  managerId?: string;
  createdAt: string;
}

export interface Board {
  id: string;
  title: string;
  titleHe: string;
  description?: string;
  isArchived: boolean;
  departmentId: string;
  department?: Department;
  createdById: string;
  createdBy?: Partial<User>;
  columns?: Column[];
  cards?: Card[];
  createdAt: string;
}

export interface Column {
  id: string;
  title: string;
  titleHe: string;
  order: number;
  color?: string;
  limit?: number;
  boardId: string;
  cards?: Card[];
  createdAt: string;
}

export interface Card {
  id: string;
  title: string;
  titleHe: string;
  description?: string;
  priority: Priority;
  status: string;
  dueDate?: string;
  startDate?: string;
  completedAt?: string;
  order: number;
  estimatedHours?: number;
  actualHours?: number;
  tags?: string;
  boardId: string;
  columnId: string;
  assigneeId?: string;
  assignee?: Partial<User>;
  createdById: string;
  createdBy?: Partial<User>;
  comments?: Comment[];
  attachments?: CardAttachment[];
  checklists?: Checklist[];
  activities?: Activity[];
  createdAt: string;
}

export interface Comment {
  id: string;
  content: string;
  cardId: string;
  userId: string;
  user?: Partial<User>;
  createdAt: string;
}

export interface Checklist {
  id: string;
  title: string;
  titleHe: string;
  order: number;
  cardId: string;
  items?: ChecklistItem[];
  createdAt: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  isCompleted: boolean;
  order: number;
  checklistId: string;
  createdAt: string;
}

export interface Asset {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  thumbnail?: string;
  tags?: string;
  description?: string;
  organizationId: string;
  uploadedById: string;
  uploadedBy?: Partial<User>;
  uploadedAt: string;
}

export interface CardAttachment {
  id: string;
  cardId: string;
  assetId: string;
  asset?: Asset;
  createdAt: string;
}

export interface Activity {
  id: string;
  action: string;
  description: string;
  metadata?: string;
  cardId?: string;
  userId: string;
  user?: Partial<User>;
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  titleHe: string;
  message: string;
  messageHe: string;
  type: string;
  isRead: boolean;
  userId: string;
  relatedCardId?: string;
  metadata?: string;
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  organizationId: string;
  departmentId?: string;
}

export interface AuthResponse {
  message: string;
  user: User;
  accessToken: string;
  refreshToken: string;
}
