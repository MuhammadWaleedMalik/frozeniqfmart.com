import { MongoClient } from 'mongodb';
import { randomBytes } from 'node:crypto';
import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'src/data/db.json');

export interface User {
  demoCheckout?: boolean;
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

type StoredDatabase = {_id: string; version: number; data: DBStructure};
const revisions = new WeakMap<DBStructure, number>();
let mongo: Promise<MongoClient> | undefined;

async function records() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is required.');
  mongo ??= new MongoClient(uri).connect().catch(error => { mongo = undefined; throw error; });
  return (await mongo).db().collection<StoredDatabase>('application_state');
}

function cleanData(data: DBStructure): DBStructure {
  const cleaned = JSON.parse(JSON.stringify(data, (key, value) =>
    /^(cardDetails|cardInfo|cardCredentials|cardNumber|cardholder|cardholderName|nameOnCard|cardExpiry|cardCvc|cvv|cvc)$/i.test(key) ? undefined : value,
  )) as DBStructure;
  const fields = cleaned.contactInfo as unknown as Record<string, unknown>;
  if (fields) {
    for (const key of Object.keys(fields)) {
      if (key.toLowerCase().endsWith('email')) fields[key] = "contact@frozeniqfmart.invalid";
      if (key.toLowerCase().includes('phone')) fields[key] = '12345678';
      if (key === 'companyName') fields[key] = "frozeniqfmart.com";
    }
  }
  return cleaned;
}

async function firstState(): Promise<DBStructure> {
  const defaults: DBStructure = {users: [], sessions: [], contactInfo: {email: 'contact@frozeniqfmart.invalid', phone: '12345678', address: '', companyName: 'frozeniqfmart.com'}};
  try {
    const source = await fs.promises.readFile(dbPath, 'utf8');
    const restored = JSON.parse(source) as Partial<DBStructure>;
    return cleanData({...defaults, ...restored});
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    return cleanData(defaults);
  }
}

export async function readDB(): Promise<DBStructure> {
  const collection = await records();
  let current = await collection.findOne({_id: 'site'});
  if (!current) {
    const data = await firstState();
    await collection.updateOne({_id: 'site'}, {$setOnInsert: {version: 0, data}}, {upsert: true});
    current = await collection.findOne({_id: 'site'});
  }
  if (!current) throw new Error('Database initialization failed.');
  const data = cleanData(current.data);
  revisions.set(data, current.version);
  return data;
}

export async function writeDB(data: DBStructure): Promise<void> {
  const version = revisions.get(data);
  if (version === undefined) throw new Error('A fresh database snapshot is required.');
  const saved = await (await records()).updateOne({_id: 'site', version}, {$set: {data: cleanData(data)}, $inc: {version: 1}});
  if (!saved.matchedCount) throw new Error('The account data changed. Retry the request.');
  revisions.set(data, version + 1);
}
export async function getUserByEmail(email: string): Promise<User | undefined> {
  const db = (await readDB());
  return db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
}

export async function getUserByName(name: string): Promise<User | undefined> {
  const db = (await readDB());
  return db.users.find(u => u.name.toLowerCase() === name.toLowerCase());
}

export async function getUserById(id: string): Promise<User | undefined> {
  const db = (await readDB());
  return db.users.find(u => u.id === id);
}

export async function createUser(user: Omit<User, 'id' | 'package' | 'packageStatus' | 'cardDetails'>): Promise<User> {
  const db = (await readDB());
  if (db.users.some(existing => existing.email.toLowerCase() === user.email.toLowerCase() || existing.name.toLowerCase() === user.name.toLowerCase())) {
    throw new Error("This account already exists.");
  }
  const newUser: User = {
    ...user,
    id: Math.random().toString(36).substring(2, 11),
    package: 'none',
    packageStatus: 'active',
    cardDetails: null
  };
  db.users.push(newUser);
  (await writeDB(db));
  return newUser;
}

export async function updateUser(id: string, updates: Partial<Omit<User, 'id'>>): Promise<User | undefined> {
  const db = (await readDB());
  const index = db.users.findIndex(u => u.id === id);
  if (index === -1) return undefined;
  
  const updatedUser = {
    ...db.users[index],
    ...updates
  };
  db.users[index] = updatedUser;
  (await writeDB(db));
  return updatedUser;
}

export async function deleteUser(id: string): Promise<boolean> {
  const db = (await readDB());
  const initialLength = db.users.length;
  db.users = db.users.filter(u => u.id !== id);
  // Also clean up user sessions
  db.sessions = db.sessions.filter(s => s.userId !== id);
  (await writeDB(db));
  return db.users.length < initialLength;
}

export async function createSession(userId: string): Promise<Session> {
  const db = (await readDB());
  // Session expires in 1 day
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
  const newSession: Session = {
    id: randomBytes(32).toString('base64url'),
    userId,
    expiresAt
  };
  db.sessions.push(newSession);
  (await writeDB(db));
  return newSession;
}

export async function getSession(id: string): Promise<Session | undefined> {
  const db = (await readDB());
  const session = db.sessions.find(s => s.id === id);
  if (!session) return undefined;
  
  // Check expiry
  if (new Date(session.expiresAt) < new Date()) {
    (await deleteSession(id));
    return undefined;
  }
  return session;
}

export async function deleteSession(id: string): Promise<void> {
  const db = (await readDB());
  db.sessions = db.sessions.filter(s => s.id !== id);
  (await writeDB(db));
}

export async function getContactInfo(): Promise<ContactInfo> {
  const db = (await readDB());
  return db.contactInfo;
}

export async function updateContactInfo(info: Partial<ContactInfo>): Promise<ContactInfo> {
  const db = (await readDB());
  db.contactInfo = {
    ...db.contactInfo,
    ...info
  };
  (await writeDB(db));
  return db.contactInfo;
}
