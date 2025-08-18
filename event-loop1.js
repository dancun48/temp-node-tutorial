

const { readFile } = require('fs');

console.log('started the first task');

//check file path!!!!!!

readFile('./content/first.txt', 'utf8', (err, result) => { //readFIle() is asynchronous/callback and is offloaded until it is completed
    if (err) {
        console.log(err);
        return;
    }
    console.log(result);
    console.log('completed first task');
})
console.log('starting the next task');

//---order of execution---
// line 5, line 17, line 14, line 15