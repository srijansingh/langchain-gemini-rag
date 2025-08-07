import { loadPDF } from "../loaders/pdf.loader";
import { splitDocs } from "../utils/textSplitter";
import { createVectorStore } from "../vectorstores/memory.store";
import { createRAGChain } from "../chains/rag.chain";


export class RAGService {
  private retriever: any;
  private ragChain: any;

  async initialize(filePath: string) {
    const rawDocs = await loadPDF(filePath);
    const split = await splitDocs(rawDocs);
    const vectorStore = await createVectorStore(split);
    this.retriever = vectorStore.asRetriever();
    this.ragChain = createRAGChain(this.retriever);
  }

  async chatWithPDF(question: string) {
    const response = await this.ragChain.invoke({ question });
    return response.content;
  }
}
