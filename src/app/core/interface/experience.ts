export interface Experience {
    company: string;
    companyUrl: string;
    client?: string;
    role: string;
    period: string;
    points: string[];
    projects?: string[];
    tech: string[];
    theme: 'green' | 'yellow' | 'muted';
}
