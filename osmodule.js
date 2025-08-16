
const os = require('os'); //no slashes

//info about current user
const user = os.userInfo();
console.log(user);

//uptime of the system - how long computer has been running
console.log(`the system uptime is ${os.uptime()} seconds`);

//data about the operating system
const currentOS = {
    name: os.type(),
    release: os.release(),
    totalMen: os.totalmem(),
    freeMem: os.freemem()
}
console.log(currentOS);