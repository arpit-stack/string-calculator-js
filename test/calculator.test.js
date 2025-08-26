test('should return 0 for an empty string', () => {
    expect(add("")).toBe(0);
});

test('should return number when only one number is provided', () => {
  expect(add("5")).toBe(5);
});
  

  