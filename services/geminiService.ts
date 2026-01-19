
import { GoogleGenAI, Type } from "@google/genai";
import { Difficulty, LearningTask } from "../types";

/**
 * Polls the Veo video operation until completion.
 */
const pollVideoOperation = async (ai: any, initialOperation: any) => {
  let operation = initialOperation;
  while (!operation.done) {
    // Poll every 10 seconds as video generation is intensive
    await new Promise(resolve => setTimeout(resolve, 10000));
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }
  return operation;
};

export const generateTaskContent = async (tech: string, topic: string): Promise<LearningTask> => {
  // Use process.env.API_KEY for initial task generation
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  // 1. Generate task text and a prompt for the video visualization
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a structured daily learning task for a software developer learning ${tech}. The specific topic is ${topic}.
               Include a clear objective, educational content in markdown, and a coding evaluation.
               Also provide a highly descriptive prompt for a video generation model (Veo) that visualizes this concept in a futuristic tech style.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          xpReward: { type: Type.NUMBER },
          difficulty: { type: Type.STRING, enum: ['Easy', 'Medium', 'Hard'] },
          content: { type: Type.STRING },
          videoPrompt: { type: Type.STRING },
          evaluation: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              starterCode: { type: Type.STRING },
              solutionPattern: { type: Type.STRING }
            },
            required: ["question", "starterCode", "solutionPattern"]
          }
        },
        required: ["title", "description", "xpReward", "difficulty", "content", "evaluation", "videoPrompt"]
      }
    }
  });

  const data = JSON.parse(response.text);
  const taskData: LearningTask = {
    ...data,
    id: Math.random().toString(36).substr(2, 9),
    difficulty: data.difficulty as Difficulty
  };

  // 2. Generate video using Veo 3.1 (Requires user-selected key)
  try {
    if (typeof window !== 'undefined' && (window as any).aistudio) {
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await (window as any).aistudio.openSelectKey();
      }
    }

    // Create a new instance right before the Veo call to use the latest selected key
    const videoAi = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    
    let operation = await videoAi.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: data.videoPrompt || `A cinematic visualization of ${topic} concept for ${tech} programming`,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    const finishedOp = await pollVideoOperation(videoAi, operation);
    const downloadLink = finishedOp.response?.generatedVideos?.[0]?.video?.uri;

    if (downloadLink) {
      // Append API key as required for the download link
      const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
      if (videoResponse.ok) {
        const blob = await videoResponse.blob();
        taskData.videoUrl = URL.createObjectURL(blob);
      }
    }
  } catch (videoError: any) {
    console.warn("Video generation failed or skipped:", videoError.message);
    // If it fails with entity not found, it's often a key selection issue
    if (videoError.message?.includes("Requested entity was not found")) {
       console.error("Key selection error - user might need to re-authenticate.");
    }
  }

  return taskData;
};

export const evaluateCode = async (task: LearningTask, userCode: string): Promise<{ passed: boolean; feedback: string }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Task: ${task.evaluation.question}
               Expected Solution Hint: ${task.evaluation.solutionPattern}
               User Provided Code: 
               \`\`\`
               ${userCode}
               \`\`\`
               Evaluate if the code is correct and follows best practices. Return JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          passed: { type: Type.BOOLEAN },
          feedback: { type: Type.STRING }
        },
        required: ["passed", "feedback"]
      }
    }
  });

  return JSON.parse(response.text);
};
