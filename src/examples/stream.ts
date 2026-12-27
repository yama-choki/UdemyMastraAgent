// src/examples/stream.ts
import { simpleChatAgent } from "../mastra/agents/simple-chat"; 
import "dotenv/config"

async function main() { 
const stream = await simpleChatAgent.stream([ 
    { role: "user", content: "日本の歴史上の偉人を一人教えてください。" }, 
  ]); 
console.log("エージェント:"); 
for await (const chunk of stream.textStream) { 
    process.stdout.write(chunk); 
  } 
} 
main(); 