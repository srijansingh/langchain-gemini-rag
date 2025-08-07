import { MemoryVectorStore } from "langchain/vectorstores/memory";
import { geminiEmbeddings } from "../config/gemini";

export const createVectorStore = async (docs: any[]) => {
  return await MemoryVectorStore.fromDocuments(docs, geminiEmbeddings);
};
