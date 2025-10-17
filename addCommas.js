/** addCommas: format a number with commas for readability.
 *
 * Examples:
 *  addCommas(1234) => "1,234"
 *  addCommas(1000000) => "1,000,000"
 *  addCommas(-5678) => "-5,678"
 *
 * Handles negatives and decimal numbers as well.
 */

function addCommas(num) {
  // Convert number to string
  let str = num.toString();

  // Split into two parts: whole number and decimal (if any)
  let [whole, decimal] = str.split('.');

  // Handle negative numbers separately
  const isNegative = whole.startsWith('-');
  if (isNegative) {
    whole = whole.slice(1); // remove "-" for formatting
  }

  // Add commas using regex: place commas before every group of 3 digits (from right)
  whole = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  // Reattach sign and decimal (if it exists)
  let formatted = (isNegative ? '-' : '') + whole;
  if (decimal) formatted += '.' + decimal;

  return formatted;
}

// Export for testing
module.exports = addCommas;







// OR a ONE STEP SOLUTION! thanks chat gpt!
// function addCommas(num) {
//   return num.toLocaleString();
// }

// module.exports = addCommas;
