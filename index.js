/**
 * @param {number} cost - original cost of a project
 * @param {number} discount - percentage (e.g. 0.1 for 10% off)
 * @returns {number} the final cost after applying the discount
 */
function applyDiscount(cost, discount) {
  return cost * (1 - discount); 
}

console.log(applyDiscount(100, .2)); //120 80
console.log(applyDiscount(100, .5)); //150 50
console.log(applyDiscount(400, .2)); //480 320

/**
 * | Size   | Estimated Time  |
 * | ---    | ---             |
 * | Tiny   | 3 days          |
 * | Small  | 15 days         |
 * | Medium | 6 weeks         |
 * | Large  | 12 weeks        |
 *
 * @param {string} size - "tiny", "small", "medium", or "large"
 * @returns {number} the number of hours the project is estimated to take
 */

const SIZE_TINY = 3;
const SIZE_SMALL = 15;
const SIZE_MEDIUM = 6;
const SIZE_LARGE = 12;
const DAILY_HOURS = 8;
const WEEKLY_HOURS = 40;

function estimateHours(size) {
  if (size === "tiny") {
    return SIZE_TINY * DAILY_HOURS;
  } else if (size === "small") {
    return SIZE_SMALL * DAILY_HOURS;
  } else if (size === "medium") {
    return SIZE_MEDIUM * WEEKLY_HOURS;
  } else if (size === "large") {
    return SIZE_LARGE * WEEKLY_HOURS;
  }
}

/**
 * TODO
 * calculateProjectCost will provide total project cost and take into account if customer is a vip
 * if a user is a vip, they will get a discount
 */
function calculateProjectCost(size, rate, isVip) {
  const hours = estimateHours(size);
  const subtotal = hours * rate;
  const VIP_DISCOUNT = 0.1;

  if (isVip) {
    return applyDiscount(subtotal, VIP_DISCOUNT);
  } else {
    return subtotal;
  }
}


console.log(calculateProjectCost("tiny", 10, true));
console.log(calculateProjectCost("large", 10, false));
console.log(calculateProjectCost("large", 10, true));