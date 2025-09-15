import { GoogleGenerativeAI } from "@google/generative-ai";

// Get API key from environment variables
const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

// Initialize the model
function initializeModel() {
  try {
    if (!GEMINI_API_KEY) {
      console.error("NEXT_PUBLIC_GEMINI_API_KEY is not set in environment variables");
      return null;
    }

    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    return genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      generationConfig: {
        temperature: 0.9,
        topP: 1,
        topK: 40,
        maxOutputTokens: 4096,
      }
    });
  } catch (error) {
    console.error("Failed to initialize Gemini model:", error);
    return null;
  }
}

// Initialize the model
const model = initializeModel();

interface TeamMember {
  name: string;
  skills: string[];
}

interface AISuggestion {
  recommendedMember: string;
  reason: string;
  collaborationTip: string;
  technicalSuggestion: string;
}

export async function getAISuggestions(teamMembers: TeamMember[], currentTask: string): Promise<AISuggestion | null> {
  if (!model) {
    console.error("Gemini model not initialized.");
    return null;
  }

  try {
    const prompt = `Given these team members with their skills:
${teamMembers.map(m => `- ${m.name}: ${m.skills.join(", ")}`).join("\n")}

And the current task/context: "${currentTask}"

Provide:
1. A specific team member recommendation based on skills and task
2. A collaboration tip that would help the team work better together
3. A relevant technical suggestion based on the team's combined skills

Format as JSON with fields: recommendedMember, reason, collaborationTip, technicalSuggestion`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    return JSON.parse(text) as AISuggestion;
  } catch (error) {
    console.error("Error getting AI suggestions:", error instanceof Error ? error.message : String(error));
    return null;
  }
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function getAIChatResponse(messages: ChatMessage[]): Promise<string> {
  // Re-initialize model if needed
  const activeModel = model || initializeModel();
  
  if (!activeModel) {
    console.error("Failed to initialize AI model");
    return "I'm having trouble connecting. Please check if your API key is correctly set.";
  }

  try {
    const userMessage = messages[messages.length - 1].content;
    
    // Simple prompt for better reliability
    const prompt = `You are a helpful AI assistant for developers. The user says: "${userMessage}"
    
Respond naturally and helpfully to their message. If they just said hello, greet them warmly and ask how you can help with their development work today.`;

    const result = await activeModel.generateContent(prompt);
    
    if (!result?.response) {
      throw new Error("No response generated");
    }

    const text = result.response.text();
    return text.trim() || "Could you please rephrase your question?";
    
  } catch (error) {
    console.error("Chat error:", error);
    
    if (error instanceof Error) {
      const errorMsg = error.message.toLowerCase();
      if (errorMsg.includes("api key") || errorMsg.includes("unauthorized")) {
        return "There's an issue with the AI configuration. Please make sure your API key is correctly set in the environment variables.";
      }
      if (errorMsg.includes("model") || errorMsg.includes("not found")) {
        return "The AI service is temporarily unavailable. Please try again in a few moments.";
      }
    }
    
    return "I encountered an error processing your request. Please try again.";
  }
}
