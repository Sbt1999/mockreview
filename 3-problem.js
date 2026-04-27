/**
 3.Print all unique employee skills from all departments in 
 alphabetical order, one per line.
 
 **/


import fs from 'fs';

const data = JSON.parse(fs.readFileSync('test2.json', 'utf-8'));


function uniquEmployeSkills(data) {


    let result = data.departments.reduce((acc, dept) => {
        dept.employees.forEach(emp => {
            console.log(emp.skills)
            if (emp.skills) {
                emp.skills.forEach(skill => acc.add(skill));
            }
        });
        return acc;
    }, new Set());

    return [...result].sort();
}

console.log(uniquEmployeSkills(data));