/**
 1.
Given a company dataset, print total salary for each department 
sorted by highest salary first.

Output Example:
Engineering: 240000
Design: 138000
HR: 75000
 */


import fs from 'fs';

const data = JSON.parse(fs.readFileSync('test2.json', 'utf-8'));


function totalSalary(data) {

    // console.log(data.departments[0].employees);


    let result = data.departments.reduce((acc, dept) => {
        const total = dept.employees.reduce((sum, emp) => sum + (emp.salary || 0), 0);
        acc.push({ name: dept.name, totalsalary: total });
        return acc;
    }, []);

    result.sort((a, b) => b.totalSalary - a.totalSalary);

    return result;
}

console.log(totalSalary(data));