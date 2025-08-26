const { add } = require('../src/calculator');

test('should return 0 for an empty string', () => {
  expect(add("")).toBe(0);
});

test('should return number when only one number is provided', () => {
  expect(add("5")).toBe(5);
});

test('should return sum of two comma-separated numbers', () => {
  expect(add("1,2")).toBe(3);
});

test('should return sum of multiple comma-separated numbers', () => {
  expect(add("1,2,3,4")).toBe(10);
});

test('should handle newline as a valid delimiter', () => {
  expect(add("1\n2,3")).toBe(6);
});

test('should support custom delimiters defined with //', () => {
  expect(add("//;\n1;2")).toBe(3);
});

test('should throw an error for negative numbers', () => {
  expect(() => add("1,-2")).toThrow("negative numbers not allowed: -2");
});

test('should show all negative numbers in exception', () => {
  expect(() => add("-1,2,-3")).toThrow("negative numbers not allowed: -1,-3");
});
  
  
  
  
  
  
  

  