import { Candidate, Job } from "./types";

export const MOCK_CANDIDATES: Candidate[] = [
    {
        id: "c1",
        name: "Alice Johnson",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice",
        status: "New",
        role_applied: "Senior Frontend Engineer",
        experience_years: 5,
        resume_summary: "Expert in React, Next.js, and TypeScript. Experience building large-scale SaaS applications. Previously at TechCorp.",
        email: "alice.j@example.com"
    },
    {
        id: "c2",
        name: "Bob Smith",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
        status: "Interview",
        role_applied: "Product Designer",
        experience_years: 8,
        resume_summary: "Award-winning designer with a focus on UI/UX and Design Systems. Proficient in Figma and Adobe Suite.",
        email: "bob.smith@example.com"
    },
    {
        id: "c3",
        name: "Charlie Davis",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie",
        status: "Screening",
        role_applied: "Backend Engineer",
        experience_years: 3,
        resume_summary: "Strong background in Python and Django. Interested in AI and Machine Learning. Contributor to several open source projects.",
        email: "charlie.d@example.com"
    },
    {
        id: "c4",
        name: "Dana Lee",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dana",
        status: "Offer",
        role_applied: "Engineering Manager",
        experience_years: 12,
        resume_summary: "Experienced leader managing teams of 10+. Focus on agile methodologies and team growth.",
        email: "dana.lee@example.com"
    }
];

export const MOCK_JOBS: Job[] = [
    {
        id: "j1",
        title: "Senior Frontend Engineer",
        department: "Engineering",
        status: "Open",
        candidates_count: 12,
        description: "We are looking for a Senior Frontend Engineer to lead our frontend team. You will be responsible for architecture and best practices."
    },
    {
        id: "j2",
        title: "Product Designer",
        department: "Design",
        status: "Open",
        candidates_count: 5,
        description: "Join our design team to create world-class user experiences. You will work closely with product managers and engineers."
    },
    {
        id: "j3",
        title: "Backend Engineer",
        department: "Engineering",
        status: "Draft",
        candidates_count: 0,
        description: "Looking for a Python expert to help scale our API."
    }
];
