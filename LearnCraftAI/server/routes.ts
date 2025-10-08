import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import * as pdfParse from "pdf-parse";
import { storage } from "./storage";
import { answerQuestionFromPdf, generateQuizFromPdf } from "./openai";

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  // Upload PDF endpoint
  app.post("/api/pdf/upload", upload.single("pdf"), async (req: Request, res: Response) => {
    try {
      const file = req.file as Express.Multer.File | undefined;
      
      if (!file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      // Extract text from PDF
      const pdfData = await pdfParse.default(file.buffer);
      const text = pdfData.text;

      // Store PDF in memory
      const savedPdf = await storage.createPdf({
        filename: file.originalname,
        text,
      });

      res.json({ 
        id: savedPdf.id, 
        filename: savedPdf.filename,
        uploadedAt: savedPdf.uploadedAt 
      });
    } catch (error) {
      console.error("Error uploading PDF:", error);
      res.status(500).json({ error: "Failed to upload PDF" });
    }
  });

  // Get all PDFs
  app.get("/api/pdfs", async (req, res) => {
    try {
      const pdfs = await storage.getAllPdfs();
      res.json(pdfs.map(pdf => ({
        id: pdf.id,
        filename: pdf.filename,
        uploadedAt: pdf.uploadedAt
      })));
    } catch (error) {
      console.error("Error fetching PDFs:", error);
      res.status(500).json({ error: "Failed to fetch PDFs" });
    }
  });

  // Delete PDF
  app.delete("/api/pdf/:id", async (req, res) => {
    try {
      await storage.deletePdf(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting PDF:", error);
      res.status(500).json({ error: "Failed to delete PDF" });
    }
  });

  // Chat endpoint - answer questions based on PDFs
  app.post("/api/chat", async (req, res) => {
    try {
      const { question, pdfId } = req.body;

      if (!question) {
        return res.status(400).json({ error: "Question is required" });
      }

      // Get all PDFs to use as context (or specific PDF if pdfId provided)
      const pdfs = await storage.getAllPdfs();
      
      if (pdfs.length === 0) {
        return res.status(400).json({ 
          error: "No PDFs uploaded. Please upload a PDF first." 
        });
      }

      // Use the most recent PDF or specified PDF
      const targetPdf = pdfId 
        ? pdfs.find(p => p.id === pdfId) 
        : pdfs[pdfs.length - 1];

      if (!targetPdf) {
        return res.status(404).json({ error: "PDF not found" });
      }

      // Get AI response
      const { answer, citations } = await answerQuestionFromPdf(
        question,
        targetPdf.text,
        targetPdf.filename
      );

      // Store user message
      await storage.createMessage({
        role: "user",
        content: question,
        citations: null,
      });

      // Store AI response
      await storage.createMessage({
        role: "assistant",
        content: answer,
        citations: JSON.stringify(citations),
      });

      res.json({ 
        answer, 
        citations,
        pdfUsed: targetPdf.filename 
      });
    } catch (error) {
      console.error("Error in chat:", error);
      res.status(500).json({ error: "Failed to process question" });
    }
  });

  // Get chat history
  app.get("/api/messages", async (req, res) => {
    try {
      const messages = await storage.getAllMessages();
      res.json(messages.map(msg => ({
        id: msg.id,
        role: msg.role,
        content: msg.content,
        citations: msg.citations ? JSON.parse(msg.citations) : [],
        createdAt: msg.createdAt
      })));
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  // Generate quiz
  app.post("/api/quiz/generate", async (req, res) => {
    try {
      const { questionType = "mcq", questionCount = 5, pdfId } = req.body;

      const pdfs = await storage.getAllPdfs();
      
      if (pdfs.length === 0) {
        return res.status(400).json({ 
          error: "No PDFs uploaded. Please upload a PDF first." 
        });
      }

      const targetPdf = pdfId 
        ? pdfs.find(p => p.id === pdfId) 
        : pdfs[pdfs.length - 1];

      if (!targetPdf) {
        return res.status(404).json({ error: "PDF not found" });
      }

      const questions = await generateQuizFromPdf(
        targetPdf.text,
        questionType,
        questionCount
      );

      res.json({ 
        questions,
        pdfUsed: targetPdf.filename 
      });
    } catch (error) {
      console.error("Error generating quiz:", error);
      res.status(500).json({ error: "Failed to generate quiz" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
