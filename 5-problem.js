/**
5.Given a search keyword, print matching employees 
whose name, designation, or skills contain the keyword 
(case insensitive), in format: Name - Department


Input:
react
Output:
Rahul - Engineering
 */

import fs from 'fs';

const data = JSON.parse(fs.readFileSync('test2.json', 'utf-8'));


function searchKeyword(data, word) {


    let result = data.departments.reduce((acc, curr) => {

        curr.employees.forEach((emp => {
            const nameMatch = emp.name?.toLowerCase().includes(word);
            const desigMatch = emp.designation?.toLowerCase().includes(word);
            const skillMatch = emp.skills?.some(skill =>
                skill.toLowerCase().includes(word)
            );
            if (nameMatch || desigMatch || skillMatch) {
                acc.push(`${emp.name} - ${emp.designation}`);
            }
        }))

        return acc;
    }, []);
    return result;
}

console.log(searchKeyword(data, "react"));