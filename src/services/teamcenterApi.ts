import axios from "axios";
import dotenv from "dotenv";
import https from "https";

dotenv.config();

const httpsAgent = new https.Agent({
  rejectUnauthorized: false, // DEV ONLY
});

const api = axios.create({
  baseURL: process.env.TEAMCENTER_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
  httpsAgent: new https.Agent({
    rejectUnauthorized: false,
  }),
  auth: {
    username: process.env.TC_USERNAME!,
    password: process.env.TC_PASSWORD!,
  },
});

export async function searchObjects(payload: unknown) {
  try {
    const response = await api.post(
      process.env.PLM_SEARCH_ENDPOINT as string,
      payload
    );

    return response.data;
  } catch (error: any) {
    console.error("Search API failed:", error?.message || error);
    throw new Error(`Teamcenter Search API failed: ${error?.message}`);
  }
}

export async function initiateWorkflow(payload: unknown) {
  try {
    const response = await api.post(
      process.env.PLM_WORKFLOW_ENDPOINT as string,
      payload
    );

    return response.data;
  } catch (error: any) {
    console.error("Workflow API failed:", error?.message || error);
    throw new Error(`Teamcenter Workflow API failed: ${error?.message}`);
  }
}