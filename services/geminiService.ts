

import { GoogleGenAI } from "@google/genai";
import { Incident } from '../types';

// FIX: Aligned with Gemini API guidelines. Removed redundant API key checks and initialized the client directly, assuming `process.env.API_KEY` is always available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const analyzeIncidentWithGemini = async (incident: Incident): Promise<string> => {
    const prompt = `
        Analyze the following cybersecurity incident and provide a concise, actionable report for a security analyst.
        The report should be in plain text and include three sections:
        
        1.  **Executive Summary:** A brief, high-level overview of the incident.
        2.  **Impact Assessment:** What are the potential business and technical impacts?
        3.  **Recommended Mitigation Steps:** A numbered list of concrete actions to take.

        **Incident Data:**
        - **Severity:** ${incident.severity}
        - **Risk Score:** ${incident.riskScore}/100
        - **Threat Actors:** ${incident.threatActors.join(', ')}
        - **Key Event Type:** ${incident.events[0].type}
        - **MITRE ATT&CK TTPs Observed:**
          ${incident.mitreTTPs.map(ttp => `- ${ttp}`).join('\n')}
        - **Incident Timeline:** First seen at ${incident.firstSeen}, last activity at ${incident.lastSeen}.

        Please provide the analysis below:
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate analysis from Gemini API.");
    }
};
