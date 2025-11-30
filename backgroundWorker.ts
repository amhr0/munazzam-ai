import { analyzeMeeting } from "./meetingAnalysis";
import { analyzeInterview } from "./interviewAnalysis";
import { analyzeVideoEmotions } from "./emotionAnalysis";
import { saveEmotionFrames } from "../db-emotions";
import { 
  getQueuedJobs, 
  updateJob, 
  getMeetingById, 
  updateMeeting,
  getInterviewById,
  updateInterview,
  createTask
} from "../db";

/**
 * Background Worker Service
 * Processes queued jobs for transcription and analysis
 */

let isProcessing = false;
let processingInterval: NodeJS.Timeout | null = null;

/**
 * Start the background worker
 */
export function startBackgroundWorker() {
  if (processingInterval) {
    console.log('[BackgroundWorker] Already running');
    return;
  }

  console.log('[BackgroundWorker] Starting...');
  
  // Process jobs every 10 seconds
  processingInterval = setInterval(async () => {
    if (!isProcessing) {
      await processQueuedJobs();
    }
  }, 10000);

  // Process immediately on start
  processQueuedJobs();
}

/**
 * Stop the background worker
 */
export function stopBackgroundWorker() {
  if (processingInterval) {