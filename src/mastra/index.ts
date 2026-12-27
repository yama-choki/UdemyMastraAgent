
import { Mastra } from '@mastra/core';
import { simpleChatAgent } from "./agents/simple-chat";

export const mastra = new Mastra({
    agents: { simpleChatAgent }
})