import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'src/data/db.json');

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  fullName: string;
  description: string;
  experience: string;
  age: number;
  package: 'none' | 'basic' | 'standard' | 'premium';
  packageStatus: 'active' | 'seized';
  cardDetails?: {
    cardholderName: string;
    cardNumber: string;
    expiryDate: string;
    cvc: string;
  } | null;
}

export interface Session {
  id: string;
  userId: string;
  expiresAt: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  companyName: string;
}

export interface DBStructure {
  users: User[];
  sessions: Session[];
  contactInfo: ContactInfo;
}

// Ensure database file exists
function ensureDB() {
  if (!fs.existsSync(dbPath)) {
    const parentDir = path.dirname(dbPath);
    if (!fs.existsSync(parentDir)) {
      fs.mkdirSync(parentDir, { recursive: true });
    }
    const defaultData: DBStructure = {
      users: [],
      sessions: [],
      contactInfo: {
        email: 'info@frozenigfmart.com',
        phone: '+1 (555) 123-4567',
        address: '123 Global Trade Blvd, Suite 400, Business District, NY 10001, United States',
        companyName: 'FrozenIgfMart Ltd.'
      }
    };
    fs.writeFileSync(dbPath, JSON.stringify(defaultData, null, 2), 'utf-8');
  }
}

export function readDB(): DBStructure {
  ensureDB();
  try {
    const content = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(content);
  } catch (error) {
    console.error('Error reading database:', error);
    return {
      users: [],
      sessions: [],
      contactInfo: {
        email: 'info@frozenigfmart.com',
        phone: '+1 (555) 123-4567',
        address: '123 Global Trade Blvd, Suite 400, Business District, NY 10001, United States',
        companyName: 'FrozenIgfMart Ltd.'
      }
    };
  }
}

export function writeDB(data: DBStructure): void {
  ensureDB();
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing to database:', error);
  }
}

export function getUserByEmail(email: string): User | undefined {
  const db = readDB();
  return db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
}

export function getUserByName(name: string): User | undefined {
  const db = readDB();
  return db.users.find(u => u.name.toLowerCase() === name.toLowerCase());
}

export function getUserById(id: string): User | undefined {
  const db = readDB();
  return db.users.find(u => u.id === id);
}

export function createUser(user: Omit<User, 'id' | 'package' | 'packageStatus' | 'cardDetails'>): User {
  const db = readDB();
  const newUser: User = {
    ...user,
    id: Math.random().toString(36).substring(2, 11),
    package: 'none',
    packageStatus: 'active',
    cardDetails: null
  };
  db.users.push(newUser);
  writeDB(db);
  return newUser;
}

export function updateUser(id: string, updates: Partial<Omit<User, 'id'>>): User | undefined {
  const db = readDB();
  const index = db.users.findIndex(u => u.id === id);
  if (index === -1) return undefined;
  
  const updatedUser = {
    ...db.users[index],
    ...updates
  };
  db.users[index] = updatedUser;
  writeDB(db);
  return updatedUser;
}

export function deleteUser(id: string): boolean {
  const db = readDB();
  const initialLength = db.users.length;
  db.users = db.users.filter(u => u.id !== id);
  // Also clean up user sessions
  db.sessions = db.sessions.filter(s => s.userId !== id);
  writeDB(db);
  return db.users.length < initialLength;
}

export function createSession(userId: string): Session {
  const db = readDB();
  // Session expires in 1 day
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
  const newSession: Session = {
    id: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
    userId,
    expiresAt
  };
  db.sessions.push(newSession);
  writeDB(db);
  return newSession;
}

export function getSession(id: string): Session | undefined {
  const db = readDB();
  const session = db.sessions.find(s => s.id === id);
  if (!session) return undefined;
  
  // Check expiry
  if (new Date(session.expiresAt) < new Date()) {
    deleteSession(id);
    return undefined;
  }
  return session;
}

export function deleteSession(id: string): void {
  const db = readDB();
  db.sessions = db.sessions.filter(s => s.id !== id);
  writeDB(db);
}

export function getContactInfo(): ContactInfo {
  const db = readDB();
  return db.contactInfo;
}

export function updateContactInfo(info: Partial<ContactInfo>): ContactInfo {
  const db = readDB();
  db.contactInfo = {
    ...db.contactInfo,
    ...info
  };
  writeDB(db);
  return db.contactInfo;
}
