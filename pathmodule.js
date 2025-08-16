//path module

const path = require('path');

//separator property - platform specific
console.log(path.sep);

//join - joins a sequence of joints using the separator - returns a normal joined path
const filePath = path.join('/content', 'generic', 'text.txt');
console.log(filePath);

//base name
const baseName = path.basename(filePath);
console.log(baseName); //returns the name of the text.txt file since it is the base file

//resolve - provides an absolute path and is often used

const absolutePath = path.resolve(__dirname, 'content', 'generic', 'text.txt');
console.log(absolutePath);