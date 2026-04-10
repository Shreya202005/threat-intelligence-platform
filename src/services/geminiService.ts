
import { GoogleGenAI } from "@google/genai";
import { Incident } from '../types';

// FIX: Initialize Gemini AI client directly as per guidelines, assuming API_KEY is always present.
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
