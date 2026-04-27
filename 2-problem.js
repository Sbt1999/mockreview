/**

2.Using monthlyRevenue and monthlyExpenses arrays, print all months 
where profit is greater than 50000.

Output Example:
Month 1: 60000
Month 2: 52000

 */

import fs from 'fs';

const data = JSON.parse(fs.readFileSync('test2.json', 'utf-8'));


function totalSalary(data) {


    const result = data.monthlyRevenue.reduce((acc, revenue, index) => {

        const expense = data.monthlyExpenses[index];
        const profit = revenue - expense;

        if (profit > 50000) {
            acc.push(`Month ${index + 1}: ${profit}`);
        }

        return acc;
    }, []);

    return result;
}

console.log(totalSalary(data));