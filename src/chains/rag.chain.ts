import { RunnableSequence } from "@langchain/core/runnables";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { geminiLLM } from "../config/gemini";

const prompt = ChatPromptTemplate.fromMessages([
  ["system", "You are a helpful assistant."],
  ["human", "{context}\n\nQuestion: {question}"],
]);

export const createRAGChain = (retriever: any) => {
  return RunnableSequence.from([
    async (input: { question: string }) => {
      const docs = await retriever.getRelevantDocuments(input.question);
      const context = docs.map((doc: any) => doc.pageContent).join("\n\n");
      return { context, question: input.question };
    },
    prompt,
    geminiLLM,
  ]);
};
