// src/examples/structured-output.ts
import { simpleChatAgent } from "../mastra/agents/simple-chat";
import type { JSONSchema7 } from "json-schema";
import "dotenv/config"

async function main() {

    const schema: JSONSchema7 = {
        type: "object",
        properties: {
            summary: { type: "string" },
            keywords: { type: "array", items: { type: "string" } },
        },
        additionalProperties: false,
        required: ["summary", "keywords"],
    }
    const response = await simpleChatAgent.generate(
        [
            {
                role: "user",
                content: "以下のテキストの要約とキーワードを提供してください: 1. 簡潔な回答 聖徳太子は、飛鳥時代の日本の政治家であり、仏教の普及や中央集権的な国家体制の確立に貢献した重要な人物です。2. 詳細な説明 聖徳太子（574年 - 622年）は、推古天皇の摂政として知られ、彼の治世において日本の政治や文化に大きな影響を与えました。彼は仏教を積極的に受け入れ、寺院の建立や仏教経典の翻訳を推進しました。また、彼は「十七条憲法」を制定し、官僚制度の整備や道徳的な指導を行い、中央集権的な国家の基盤を築きました。聖徳太子は、国際的な交流を重視し、隋との外交を行ったことでも知られています。3. 関連する興味深い事実 聖徳太子は、彼の名を冠した「聖徳太子信仰」が広まり、後世においても多くの寺院や神社が彼を祀っています。また、彼は「七福神」の一人としても知られ、特に商売繁盛の神として信仰されています。 ",
            },
        ],
        { structuredOutput: { schema } }
    );

    console.log("構造化出⼒:", response.object);
}
main(); 