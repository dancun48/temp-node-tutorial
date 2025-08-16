
// file system module - blocking (synchroniously), non-blocking (asynchronously)

const { readFileSync, writeFileSync } = require('fs');
console.log('start');

//reading from files - path to the file + the encoding
const first = readFileSync('./content/first.txt', 'utf8');
const second = readFileSync('./content/second.txt', 'utf8');

//console.log(first);
//console.log(second);

//creating a new file - file name(node will create if there isn't one) and content to be written
//overwrites anything pre-existing in the file if there is an existing file - default

//writeFileSync('./content/result-sync.txt', `here is the result: ${first}, ${second}`);

//appending to the file
writeFileSync('./content/result-sync.txt', `here is the result: ${first}, ${second}`, {flag: 'a'});

console.log('done with this task');
console.log('starting the next one');

//javascript will read the code top-down in a synchronous manner - blocking