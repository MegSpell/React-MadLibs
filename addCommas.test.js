const addCommas = require("./addCommas");

describe("#addCommas", () => {
  // (from starter) sanity check
  test("it is a function", () => {
    expect(typeof addCommas).toBe("function");
  });

  // non-bonus examples from the table
  test("formats small numbers without commas", () => {
    expect(addCommas(6)).toBe("6");
  });

  test("formats thousands", () => {
    expect(addCommas(1234)).toBe("1,234");
  });

  test("formats millions", () => {
    expect(addCommas(1000000)).toBe("1,000,000");
  });

  test("formats very large numbers", () => {
    expect(addCommas(9876543210)).toBe("9,876,543,210");
  });

  test("handles negatives without commas needed", () => {
    expect(addCommas(-10)).toBe("-10");
  });

  test("handles negatives with commas", () => {
    expect(addCommas(-5678)).toBe("-5,678");
  });

  // ----- BONUS TESTS -----
  test("formats positive decimals", () => {
    expect(addCommas(12345.678)).toBe("12,345.678");
  });

  test("formats negative decimals", () => {
    expect(addCommas(-3141592.65)).toBe("-3,141,592.65");
  });
});










////////////////////////////////////////////////
// Meg React-MadLibs % npm test

// > react-1@1.0.0 test
// > jest addCommas.test.js

//  PASS  ./addCommas.test.js
//   #addCommas
//     ✓ it is a function (1ms)
//     ✓ formats small numbers without commas
//     ✓ formats thousands
//     ✓ formats millions (1ms)
//     ✓ formats very large numbers
//     ✓ handles negatives without commas needed
//     ✓ handles negatives with commas
//     ✓ formats positive decimals
//     ✓ formats negative decimals

// Test Suites: 1 passed, 1 total
// Tests:       9 passed, 9 total
// Snapshots:   0 total
// Time:        0.355s
// Ran all test suites matching /addCommas.test.js/i.