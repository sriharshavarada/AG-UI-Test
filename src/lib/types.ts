export type CandidateStatus = "New" | "Screening" | "Interview" | "Offer" | "Hired" | "Rejected";
export type JobStatus = "Open" | "Closed" | "Draft";
export type ApplicationStatus = "Applied" | "Screening" | "Interview" | "Offer" | "Hired" | "Rejected";
export type InterviewType = "Phone Screen" | "Technical" | "Culture Fit" | "Final Round";

export type Candidate = {
  id: string;
  name: string;
  avatar_url: string;
  email: string;
  bio: string;
  location: string;
  skills: string[];
  experience_years: number;
  resume_summary: string;
  status?: CandidateStatus;

  // Computed fields (for UI convenience)
  active_applications?: number;
};

export type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  status: JobStatus;
  description: string;
  requirements: string[];
  salary_range: string;
  posted_date: string;
  hiring_manager: string;

  // Computed
  candidates_count?: number;
};

export type Application = {
  id: string;
  job_id: string;
  candidate_id: string;
  status: ApplicationStatus;
  applied_date: string;
  last_activity_date: string;
};

export type Interview = {
  id: string;
  application_id: string;
  date: string; // ISO String
  interviewer_name: string;
  type: InterviewType;
  notes?: string;
};

export type Activity = {
  id: string;
  candidate_id: string;
  application_id?: string;
  type: "status_change" | "email" | "note" | "interview";
  description: string;
  timestamp: string;
};

// Expanded Agent State to hold the full relational DB
export type AgentState = {
  candidates: Candidate[];
  jobs: Job[];
  applications: Application[];
  interviews: Interview[];
  activities: Activity[];
};
