/**
4.Given input user count, print the cheapest matching subscription 
plan name and price.

Input:
20
Output:
Pro - 2499
 */


import fs from 'fs';

const data = JSON.parse(fs.readFileSync('test2.json', 'utf-8'));


function uniquEmployeSkills(data, input) {


    let result = data.subscriptionPlans.reduce((acc, curr) => {

        if (curr.usersLimit >= input) {
            if (!acc.price || curr.price < acc.price) {
                acc = { plan: curr.plan, price: curr.price }
            }
        }
        return acc;
    }, {});
    return result;
}

console.log(uniquEmployeSkills(data, 2555));