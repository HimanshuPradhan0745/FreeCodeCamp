import { type User, type InsertUser, type Pdf, type InsertPdf, type Message, type InsertMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // PDF operations
  createPdf(pdf: InsertPdf): Promise<Pdf>;
  getPdf(id: string): Promise<Pdf | undefined>;
  getAllPdfs(): Promise<Pdf[]>;
  deletePdf(id: string): Promise<void>;
  
  // Message operations
  createMessage(message: InsertMessage): Promise<Message>;
  getAllMessages(): Promise<Message[]>;
  clearMessages(): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private pdfs: Map<string, Pdf>;
  private messages: Map<string, Message>;

  constructor() {
    this.users = new Map();
    this.pdfs = new Map();
    this.messages = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createPdf(insertPdf: InsertPdf): Promise<Pdf> {
    const id = randomUUID();
    const pdf: Pdf = {
      ...insertPdf,
      id,
      uploadedAt: new Date(),
    };
    this.pdfs.set(id, pdf);
    return pdf;
  }

  async getPdf(id: string): Promise<Pdf | undefined> {
    return this.pdfs.get(id);
  }

  async getAllPdfs(): Promise<Pdf[]> {
    return Array.from(this.pdfs.values());
  }

  async deletePdf(id: string): Promise<void> {
    this.pdfs.delete(id);
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.messages.set(id, message);
    return message;
  }

  async getAllMessages(): Promise<Message[]> {
    return Array.from(this.messages.values()).sort(
      (a, b) => a.createdAt.getTime() - b.createdAt.getTime()
    );
  }

  async clearMessages(): Promise<void> {
    this.messages.clear();
  }
}

export const storage = new MemStorage();
