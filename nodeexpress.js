//node js-callbacks, promises, async-await, html, css, es6
//intro-install-node js fundamentals-express js tutorial-building apps
//browser js = dom, window, interactive apps, no filesystem, fragmentation, es6 modules
//node js = no dom, no window, serverside, filesystem, versions, common js
//REPL-read eval print loop
//CLI-command line interphase

//GLOBALS - no window!!

//__dirname = path to current directory (double underscores)
//__filname = file name
//require   = function to use modules (commonjs)
//module    = information about current module (file)
//process   = information about environment where the program is being executed

//Modules
//          = encapsulated code (only share minimum - controlled sharing)
//          = every file in node is a module

//built-in modules - OS, PATH, FS, HTTP

//OS - operating system module - for interacting with the OS and the server
//PATH - 
//FS - file system = reading
//HTTP - 

//------------npm-------------
//npm --v => to check if npm is installed
//npm = re-use our own code / re-use other people's code / share our solutions
//package = re-usable code aka dependencies / modules

//local dependency = use it only in a particular project
//npm i <packageName>

//global dependency = can be used in any project
//npm install -g <packageName>
//sudo install -g <packageName> (mac)

//----------package.json-----------------

//package.json - manifest file that stores important information about a project/package
//manual approach - create package.json in the root, create properties etc.
//npm init - step-by-step - press Enter to skip
//npm init -y (everything default)


//------read more----
// 1. package json
// 2. event loops

//---EVENTS-------
// most basic syntax with 'on' and 'emitter' methods

//----STREAMS------
// 1. writeable - write data sequentially
// 2. readable - read data sequentally
// 3. duplex - writeable & readable sequentially
// 4. transform - change where and how data is written and or read

// --------how the web server works----------

//request message - what the user asks from the server => method, url
// GET    = read data
// POST   = insert data
// PUT    = update data
// DELETE = delete data

// header - optional general information about the webpage
// body   - optional aka payload
// status code and text i.e. 200 => OK
