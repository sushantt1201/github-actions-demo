const add=require("./app");
const assert=require("assert");

assert.strictEqual(add(5,3),8);
assert.strictEqual(add(10,20),30);
assert.strictEqual(add(2,2),4);

console.log("all tests passed successfully!");

    
