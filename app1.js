
//rabeprazole better than esomeprazole - 23,500

const _ = require('lodash');

const items = [1, [2, [3, [4]]]];
const newItems = _.flattenDeep(items);
console.log(newItems);  // returns [ 1, 2, 3, 4 ]