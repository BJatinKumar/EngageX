import { NextResponse } from "next/server";
import { getAISuggestions } from "@/lib/ai/gemini";

const getFallbackSuggestions = (task: string, teamMembers: any[]) => {
  // Find the most relevant team member based on task keywords
  const taskLower = task.toLowerCase();
  let recommendedMember = teamMembers[0];
  
  if (taskLower.includes("design") || taskLower.includes("ui") || taskLower.includes("ux")) {
    recommendedMember = teamMembers.find(m => 
      m.skills.some((s: string) => s.toLowerCase().includes("design") || s.toLowerCase().includes("ui"))
    ) || teamMembers[0];
  } else if (taskLower.includes("data") || taskLower.includes("ml") || taskLower.includes("ai")) {
    recommendedMember = teamMembers.find(m => 
      m.skills.some((s: string) => s.toLowerCase().includes("data") || s.toLowerCase().includes("machine"))
    ) || teamMembers[0];
  } else if (taskLower.includes("frontend") || taskLower.includes("react")) {
    recommendedMember = teamMembers.find(m => 
      m.skills.some((s: string) => s.toLowerCase().includes("react") || s.toLowerCase().includes("frontend"))
    ) || teamMembers[0];
  }

  return {
    recommendedMember: recommendedMember.name,
    reason: `${recommendedMember.name} has expertise in ${recommendedMember.skills.join(", ")} which aligns well with this task.`,
    collaborationTip: "Consider starting with a quick team sync to align on goals and approach. Break down the task into smaller, manageable pieces.",
    technicalSuggestion: "Utilize version control best practices and maintain clear documentation as you progress."
  };
};

export async function POST(request: Request) {
  try {
    const { task, teamMembers } = await request.json();
    
    if (!task || !teamMembers) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    try {
      const suggestions = await getAISuggestions(teamMembers, task);
      if (suggestions) {
        return NextResponse.json(suggestions);
      }
    } catch (aiError) {
      console.error("Error getting AI suggestions:", aiError);
      // Continue to fallback if AI fails
    }

    // Use fallback suggestions if AI fails or returns null
    const fallbackSuggestions = getFallbackSuggestions(task, teamMembers);
    return NextResponse.json(fallbackSuggestions);
  } catch (error) {
    console.error("Error in AI suggestions route:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
