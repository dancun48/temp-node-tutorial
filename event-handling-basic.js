
//most basic syntax of an event with 'on' and 'emit'

const EventEmitter = require('events');     //class
const customEmitter = new EventEmitter();    //first instance of the class
customEmitter.on('response', (name, id) => {
    console.log(`data received by the user ${name} with the id of ${id}`)
})
customEmitter.on('response', () => {
    console.log(`some other logic here `)
})
customEmitter.emit('response', 'dancun', 23);