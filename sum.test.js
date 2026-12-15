import sum from "./sum.js";

describe("multiple test ",()=>{

test("adds 2 + 2 to equal 4", () =>{
  expect(sum(2,2)).toBe(4);
});

test("adds -2 + 2 to equal 0", () =>{
  expect(sum(-2,2)).toBe(0);
});

test("adds -2 - 2 to equal -4", () =>{
  expect(sum(-2,-2)).toBe(-4);
});

})