
const amount = 20;
if(amount < 10){
    console.log('small number');
}else{
    console.log('large number');
}

console.log('my first node program');

console.log(__dirname);
console.log(__filename);
console.log(require);
console.log(module);
console.log(process);

setInterval(() => {
    console.log('hello world');
},2000)

const names = require('./module1');
const hi = require('./module2');
const data = require('./modulealternative');

//still works so long as there is a function inside the module - importing a module automatically invokes it
require('./app2');

console.log(data)
console.log(names);

hi(names.dan);
hi(names.ochieng);
hi('otieno');