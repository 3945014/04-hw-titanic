import fs from "node:fs";
import readline from 'node:readline';

const fileStream = fs.createReadStream('./train.csv', 'utf-8');

const reader = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
});

let firstRow = true;
const totalFares = {'1': 0, '2': 0, '3': 0};
const totalPassengers = {'1': 0, '2': 0, '3': 0};
let totalSurvived = {'men': 0, 'women': 0, 'children': 0};
let totalNotSurvived = {'men': 0, 'women': 0, 'children': 0};

reader.on('line', (line) => {
    if (firstRow) {
        firstRow = false;
        return;
    } else {
        let pasanger = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
        totalFares[pasanger[2]] += +pasanger[9];
        totalPassengers[pasanger[2]] += 1;
        if (+pasanger[5] < 18 && +pasanger[5] > 0) {
            pasanger[1] === '0' ? totalNotSurvived['children'] += 1 : totalSurvived['children'] += 1;
        } else {
            if (pasanger[4] === 'male') {
                pasanger[1] === '0' ? totalNotSurvived['men'] += 1 : totalSurvived['men'] += 1;
            } else {
                pasanger[1] === '0' ? totalNotSurvived['women'] += 1 : totalSurvived['women'] += 1;
            }
        }
    }

});

reader.on('close', () => {
    console.log(`Total fares: ${(totalFares['1'] + totalFares['2'] + totalFares['3']).toFixed(2)}`);
    console.log(`Average fare for 1 class: ${(totalFares['1'] / totalPassengers['1']).toFixed(2)}`);
    console.log(`Average fare for 2 class: ${(totalFares['2'] / totalPassengers['2']).toFixed(2)}`);
    console.log(`Average fare for 3 class: ${(totalFares['3'] / totalPassengers['3']).toFixed(2)}`);
    console.log(`Total survived: ${totalSurvived.children + totalSurvived.men + totalSurvived.women}`);
    console.log(`Total not survived: ${totalNotSurvived.children + totalNotSurvived.men + totalNotSurvived.women}`);
    console.log(`Total survived men: ${totalSurvived.men}`);
    console.log(`Total survived women: ${totalSurvived.women}`);
    console.log(`Total survived children: ${totalSurvived.children}`);
    console.log(`Total not survived men: ${totalNotSurvived.men}`);
    console.log(`Total not survived women: ${totalNotSurvived.women}`);
    console.log(`Total not survived children: ${totalNotSurvived.children}`);
});