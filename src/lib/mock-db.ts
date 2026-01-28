import { AgentState, Application, Candidate, Interview, Job, Activity } from "./types";

// --- Seed Data ---

const JOB_TITLES = [
    "Senior Frontend Engineer", "Product Manager", "UX Designer", "Sales Manager", "Marketing Director",
    "DevOps Engineer", "Data Scientist", "Customer Success Lead", "HR Specialist", "Account Executive"
];

const DEPARTMENTS = ["Engineering", "Product", "Design", "Sales", "Marketing", "Operations", "Data", "Customer Success", "People", "Sales"];

const SKILLS = ["React", "TypeScript", "Node.js", "Python", "AWS", "Figma", "Salesforce", "SQL", "Docker", "Communication", "Leadership"];

// Helper to generate IDs
const id = (prefix: string) => `${prefix}-${Math.random().toString(36).substr(2, 9)}`;

// Generate Jobs
const JOBS: Job[] = JOB_TITLES.map((title, i) => ({
    id: `job-${i + 1}`,
    title,
    department: DEPARTMENTS[i],
    location: "San Francisco, CA (Remote Hybrid)",
    status: "Open",
    description: `We are looking for a talented ${title} to join our ${DEPARTMENTS[i]} team. You will play a key role in efficient scaling.`,
    requirements: ["5+ years experience", "Strong communication", "Leadership skills"],
    salary_range: "$120k - $180k",
    posted_date: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 30).toISOString(),
    hiring_manager: "Sarah Connor"
}));

const CANDIDATE_NAMES = [
    "Alice Johnson", "Bob Smith", "Charlie Davis", "Diana Prince", "Ethan Hunt",
    "Fiona Gallagher", "George Martin", "Hannah Abbott", "Ian Malcolm", "Julia Stiles",
    "Kevin Bacon", "Luna Lovegood", "Michael Scott", "Nancy Wheeler", "Oscar Martinez",
    "Pam Beesly", "Quentin Tarantino", "Rachel Green", "Steve Harrington", "Tony Stark",
    "Ursula Buffay", "Victor Krum", "Wanda Maximoff", "Xander Harris", "Yvonne Strahovski"
];

const CANDIDATES: Candidate[] = CANDIDATE_NAMES.map((name, i) => ({
    id: `cand-${i + 1}`,
    name: name,
    avatar_url: `https://avatar.vercel.sh/cand-${i + 1}`,
    email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
    bio: "Experienced professional with a passion for building great products.",
    location: "San Francisco, CA",
    skills: SKILLS.sort(() => .5 - Math.random()).slice(0, 3),
    experience_years: Math.floor(Math.random() * 10) + 2,
    resume_summary: "Proven track record of success in fast-paced environments. Expert in their field.",
    status: "New"
}));

// Generate Applications (Link Candidates to Jobs)
const APPLICATIONS: Application[] = [];
// Every candidate applies to 1-3 jobs
CANDIDATES.forEach(cand => {
    const numApps = Math.floor(Math.random() * 3) + 1;
    const shuffledJobs = [...JOBS].sort(() => 0.5 - Math.random());
    const selectedJobs = shuffledJobs.slice(0, numApps);

    selectedJobs.forEach(job => {
        const statuses = ["Applied", "Screening", "Interview", "Offer", "Rejected", "Hired"];
        // Weighted status (mostly Applied/Screening)
        const status = Math.random() > 0.7 ? statuses[Math.floor(Math.random() * statuses.length)] : "Applied";

        APPLICATIONS.push({
            id: id('app'),
            job_id: job.id,
            candidate_id: cand.id,
            status: status as any,
            applied_date: new Date().toISOString(),
            last_activity_date: new Date().toISOString()
        });
    });
});

// Generate Interviews for Active Applications
const INTERVIEWS: Interview[] = [];
APPLICATIONS.filter(a => ["Interview", "Offer"].includes(a.status)).forEach(app => {
    INTERVIEWS.push({
        id: id('int'),
        application_id: app.id,
        date: new Date(Date.now() + Math.random() * 1000 * 60 * 60 * 24 * 7).toISOString(),
        interviewer_name: "John Doe",
        type: "Technical",
        notes: "Prepare system design questions."
    });
});

// Generate Activities
const ACTIVITIES: Activity[] = [];
APPLICATIONS.forEach(app => {
    ACTIVITIES.push({
        id: id('act'),
        candidate_id: app.candidate_id,
        application_id: app.id,
        type: "status_change",
        description: `Applied to ${JOBS.find(j => j.id === app.job_id)?.title}`,
        timestamp: app.applied_date
    });
});


export const INITIAL_STATE: AgentState = {
    jobs: JOBS.map(j => ({ ...j, candidates_count: APPLICATIONS.filter(a => a.job_id === j.id).length })),
    candidates: CANDIDATES.map(c => ({ ...c, active_applications: APPLICATIONS.filter(a => a.candidate_id === c.id).length })),
    applications: APPLICATIONS,
    interviews: INTERVIEWS,
    activities: ACTIVITIES
};
