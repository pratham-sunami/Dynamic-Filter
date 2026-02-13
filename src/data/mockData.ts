import { Employee } from '../types';


const departments = ['Engineering', 'Product', 'Sales', 'Marketing', 'HR', 'Finance', 'Legal'];
const roles = ['Junior', 'Senior', 'Lead', 'Manager', 'Director', 'Intern'];
const skillsList = ['React', 'TypeScript', 'Node.js', 'Python', 'Java', 'Go', 'AWS', 'Docker', 'Kubernetes', 'SQL', 'NoSQL', 'GraphQL'];
const cities = [
    { city: 'San Francisco', state: 'CA', country: 'USA' },
    { city: 'New York', state: 'NY', country: 'USA' },
    { city: 'London', state: 'England', country: 'UK' },
    { city: 'Berlin', state: 'Berlin', country: 'Germany' },
    { city: 'Tokyo', state: 'Tokyo', country: 'Japan' },
    { city: 'Sydney', state: 'NSW', country: 'Australia' },
    { city: 'Toronto', state: 'ON', country: 'Canada' },
    { city: 'Austin', state: 'TX', country: 'USA' },
];

const generateRandomDate = (start: Date, end: Date) => {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString().split('T')[0];
};

const getRandomSubset = <T>(array: T[], min: number, max: number): T[] => {
    const shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.floor(Math.random() * (max - min + 1)) + min);
};

export const generateMockData = (count: number = 75): Employee[] => {
    return Array.from({ length: count }, (_, index) => {
        const dept = departments[Math.floor(Math.random() * departments.length)];
        const role = roles[Math.floor(Math.random() * roles.length)];
        const loc = cities[Math.floor(Math.random() * cities.length)];

        return {
            id: index + 1,
            name: `Employee ${index + 1}`, // Simplification, could use authentic names if needed
            email: `employee${index + 1}@company.com`,
            department: dept,
            role: `${role} ${dept === 'Engineering' ? 'Developer' : 'Specialist'}`,
            salary: Math.floor(Math.random() * 120000) + 40000,
            joinDate: generateRandomDate(new Date(2018, 0, 1), new Date()),
            isActive: Math.random() > 0.1, // 90% active
            skills: getRandomSubset(skillsList, 1, 5),
            address: loc,
            projects: Math.floor(Math.random() * 10),
            lastReview: generateRandomDate(new Date(2023, 0, 1), new Date()),
            performanceRating: Number((Math.random() * 2 + 3).toFixed(1)), // 3.0 to 5.0
        };
    });
};

export const MOCK_DATA = generateMockData();
