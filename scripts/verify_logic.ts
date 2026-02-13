
import { applyFilters } from '../src/utils/filterUtils';
import { MOCK_DATA } from '../src/data/mockData';
import { FilterRule } from '../src/types';

console.log('Starting Logic Verification...');
console.log(`Loaded ${MOCK_DATA.length} mock records.`);

// Test 1: Filter by Department (Engineering)
const engineeringFilter: FilterRule = {
    id: '1',
    fieldId: 'department',
    operator: 'is', // or 'equals' depending on implementation for select
    value: 'Engineering'
};

// Check if 'is' operator works for text/select
// In filterUtils.ts: case 'is': return val === filterVal;
const engineers = applyFilters(MOCK_DATA, [engineeringFilter]);
console.log(`\nTest 1: Department = Engineering`);
console.log(`Expected: Only Engineering`);
console.log(`Result Highlighting: ${engineers.length} records found.`);
const nonEng = engineers.find(e => e.department !== 'Engineering');
if (nonEng) {
    console.error('❌ Failed: Found non-engineering employee:', nonEng.department);
} else {
    console.log('✅ Passed');
}

// Test 2: Filter by Salary (Range)
const salaryFilter: FilterRule = {
    id: '2',
    fieldId: 'salary',
    operator: 'between',
    value: [50000, 100000]
};
const midLevel = applyFilters(MOCK_DATA, [salaryFilter]);
console.log(`\nTest 2: Salary Between 50k and 100k`);
console.log(`Result: ${midLevel.length} records found.`);
const outOfRange = midLevel.find(e => e.salary < 50000 || e.salary > 100000);
if (outOfRange) {
    console.error('❌ Failed: Found out of range salary:', outOfRange.salary);
} else {
    console.log('✅ Passed');
}

// Test 3: Nested Object (Address City)
const cityFilter: FilterRule = {
    id: '3',
    fieldId: 'address.city',
    operator: 'contains',
    value: 'York' // Should match 'New York'
};
const yorkers = applyFilters(MOCK_DATA, [cityFilter]);
console.log(`\nTest 3: Address.City contains "York"`);
console.log(`Result: ${yorkers.length} records found.`);
const badCity = yorkers.find(e => !e.address.city.includes('York'));
if (badCity) {
    console.error('❌ Failed: Found wrong city:', badCity.address.city);
} else {
    console.log('✅ Passed');
}

// Test 4: Array (Skills)
// In filterUtils: case 'in': return intersection.length > 0;
const reactFilter: FilterRule = {
    id: '4',
    fieldId: 'skills',
    operator: 'in',
    value: ['React']
};
const reactDevs = applyFilters(MOCK_DATA, [reactFilter]);
console.log(`\nTest 4: Skills Includes "React"`);
console.log(`Result: ${reactDevs.length} records found.`);
const noReact = reactDevs.find(e => !e.skills.includes('React'));
if (noReact) {
    console.error('❌ Failed: Found dev without React:', noReact.skills);
} else {
    console.log('✅ Passed');
}

// Test 5: Multiple Filters (AND logic)
// Engineering AND Salary > 80k
const seniorEngFilters: FilterRule[] = [
    { id: '1', fieldId: 'department', operator: 'is', value: 'Engineering' },
    { id: '2', fieldId: 'salary', operator: 'gt', value: 80000 }
];
const seniorEngs = applyFilters(MOCK_DATA, seniorEngFilters);
console.log(`\nTest 5: Engineering AND Salary > 80k`);
console.log(`Result: ${seniorEngs.length} records found.`);
const badSenior = seniorEngs.find(e => e.department !== 'Engineering' || e.salary <= 80000);
if (badSenior) {
    console.error('❌ Failed:', badSenior);
} else {
    console.log('✅ Passed');
}

console.log('\nVerification Complete.');
