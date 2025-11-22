import "dotenv/config";

import {
  Agent,
  OpenAIProvider,
  setDefaultOpenAIClient,
  setOpenAIAPI,
  run,
} from "@openai/agents";
import OpenAI from "openai";
import { log } from "console";

const openaiClient = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: process.env.BASE_URL,
});
const modelProvider = new OpenAIProvider({
  openAIClient: openaiClient,
});
setDefaultOpenAIClient(openaiClient);
setOpenAIAPI("chat_completions");

const hello_world_agent = new Agent({
  name: "hello world",
  instructions: "You are an agent that always say hello world",
  model: process.env.GEMINI_MODEL,
});

async function main(query: string) {
  const result = await run(hello_world_agent, query);
  log(result);
}

main("Salam");
