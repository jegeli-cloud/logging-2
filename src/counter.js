//Hold integer count state in-memory
let count = 0;
//increase current count
const increase = () => ++count;
//Read and return current count
const read = () => count;
//Zero/reset current count
const reset = () => { count = 0; return count; };

module.exports = { read, increase, reset };