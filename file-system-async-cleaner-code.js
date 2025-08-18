
const { readFile,writeFile } = require('fs').promises;

const start = async () => {
    try {
        const first = await readFile('./content/first.txt', 'utf8');
        const second = await readFile('./content/second.txt', 'utf8');
        await writeFile('./content/result-mind-grenade.txt', `THIS IS AWESOME: ${first} : ${second }`, { flag: 'a'})
        console.log(first, second);
    } catch(err) {
        console.log(err)
    }
    
}
start();


//----using util/promisify---------
/*
const util = require('util');
const readFilePromise = util.promisify(readFile);
const writeFilePromise = util.promisify(writeFile);


const start = async () => {
    try {
        const first = await readFilePromise('./content/first.txt', 'utf8');
        const second = await writeFilePromise('./content/second.txt', 'utf8');
        await writeFilePromise('./content/result-mind-grenade.txt', `THIS IS AWESOME: ${first} : ${second}`, { flag: 'a'})
        console.log(first, second);
    } catch(err) {
        console.log(err)
    }
    
}
start();

//------callback-hell--------
/*
readFile(path, 'utf8', (err, response) => {
            if (err) {
                reject(err);
            } else {
                resolve(response);
            }
        })


//------using a Promise----------

const getText = (path) => {
    return new Promise((resolve, reject) => {
        readFile(path, 'utf8', (err, response) => {
            if (err) {
                reject(err);
            } else {
                resolve(response);
            }
        })
    })
}

//getText('./content/first.txt').then((response) => console.log(response)).catch((err) => console.log(err));

const start = async () => {
    try {
        const first = await getText('./content/first.txt');
        const second = await getText('./content/second.txt');
        console.log(first, second);
    } catch(err) {
        console.log(err)
    }
    
}
start();
*/