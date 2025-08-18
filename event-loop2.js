// started operating system process

console.log('first');
setTimeout(() => {      //asynchronous and is offloaded while the next immediate code(s) are executed and the this is put at the end of the line
    console.log('second');
}, 0)
console.log('third');

//completed and exited operating system process