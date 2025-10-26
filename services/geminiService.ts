
import { GoogleGenAI, Type } from "@google/genai";
import type { UserProfile, Project } from '../types';

const projectSchema = {
  type: Type.OBJECT,
  properties: {
    projectName: { type: Type.STRING, description: 'A creative and unique name for the project.' },
    tagline: { type: Type.STRING, description: 'A short, catchy tagline for the project.' },
    overview: { type: Type.STRING, description: 'A brief overview of the project idea.' },
    prd: {
      type: Type.OBJECT,
      properties: {
        introduction: { type: Type.STRING },
        userPersonas: { type: Type.ARRAY, items: { type: Type.STRING } },
        features: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: { feature: { type: Type.STRING }, description: { type: Type.STRING } },
            required: ['feature', 'description'],
          },
        },
        technicalRequirements: { type: Type.STRING },
      },
      required: ['introduction', 'userPersonas', 'features', 'technicalRequirements'],
    },
    projectPlan: {
      type: Type.OBJECT,
      properties: {
        mission: { type: Type.STRING, description: 'The overall mission of the project.' },
        context: { type: Type.STRING, description: 'The context or background for this project.' },
        plan: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: { phase: { type: Type.STRING }, tasks: { type: Type.ARRAY, items: { type: Type.STRING } } },
            required: ['phase', 'tasks'],
          },
          description: 'A high-level project plan using the Mission, Context, Plan (MCP) framework.',
        },
      },
      required: ['mission', 'context', 'plan'],
    },
    designGuide: {
      type: Type.OBJECT,
      properties: {
        colorPalette: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: { name: { type: Type.STRING }, hex: { type: Type.STRING } },
            required: ['name', 'hex'],
          },
        },
        typography: {
          type: Type.OBJECT,
          properties: { headerFont: { type: Type.STRING }, bodyFont: { type: Type.STRING } },
          required: ['headerFont', 'bodyFont'],
        },
        uiUxPrinciples: { type: Type.ARRAY, items: { type: Type.STRING } },
        copywritingTone: { type: Type.STRING },
      },
      required: ['colorPalette', 'typography', 'uiUxPrinciples', 'copywritingTone'],
    },
    implementationDetails: {
      type: Type.OBJECT,
      properties: {
        featuresToBuild: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: { feature: { type: Type.STRING }, details: { type: Type.STRING } },
            required: ['feature', 'details'],
          },
        },
        suggestedLibraries: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: { name: { type: Type.STRING }, reason: { type: Type.STRING } },
            required: ['name', 'reason'],
          },
        },
      },
      required: ['featuresToBuild', 'suggestedLibraries'],
    },
    learningOutcomes: {
      type: Type.OBJECT,
      properties: {
        technicalSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
        softSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ['technicalSkills', 'softSkills'],
    },
  },
  required: ['projectName', 'tagline', 'overview', 'prd', 'projectPlan', 'designGuide', 'implementationDetails', 'learningOutcomes'],
};

export const generateProjectIdea = async (profile: UserProfile, history: Project[]): Promise<Project> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const historyTitles = history.map(p => p.projectName).join(', ') || 'None';

  const prompt = `
    You are an expert project manager and mentor for a developer learner. Your task is to generate a comprehensive, real-world project brief.

    **CRITICAL INSTRUCTIONS:**
    1.  **DO NOT GENERATE ANY CODE.** Your output must be a project plan, not a coded solution.
    2.  The response MUST be a single, valid JSON object that strictly adheres to the provided schema.
    3.  The project idea must be NEW and UNIQUE, avoiding any resemblance to the projects in the user's history.

    **User Profile:**
    - Interests: ${profile.interests.join(', ')}
    - Background/Skill Level: ${profile.background}
    - Goals: ${profile.goals.join(', ')}

    **User's Project History (Avoid these ideas):**
    ${historyTitles}

    Generate a project brief that is challenging but achievable for the user's skill level. The goal is to provide a complete starting point for a project-based learning experience, as if it were a real internship task.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: projectSchema,
        },
    });
    
    const projectData = JSON.parse(response.text);
    return projectData as Project;

  } catch (error) {
    console.error("Error generating project idea:", error);
    throw new Error("Failed to generate project idea from Gemini API.");
  }
};
