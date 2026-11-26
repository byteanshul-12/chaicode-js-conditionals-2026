/**
 * 🎬 The Starlight Cinema
 *
 * You've just been hired at Starlight Cinema! Your first task is to build
 * the automated ticket pricing system. The manager hands you a sticky note
 * with the pricing rules scribbled on it:
 *
 * Age Groups:
 *   - Children (0–12): $8
 *   - Teens (13–17): $12
 *   - Adults (18–59): $15
 *   - Seniors (60+): $10
 *
 * Weekend Surcharge:
 *   - Add $3 on weekends (when isWeekend is true)
 *
 * Rules:
 *   - If age is negative or not a number, return -1
 *   - isWeekend is a boolean
 *
 * @param {number} age - The customer's age
 * @param {boolean} isWeekend - Whether it's a weekend
 * @returns {number} The ticket price, or -1 for invalid input
 */
export function getTicketPrice(age, isWeekend) {
  // Your code here
  let childrenParkingTotal = 8;
  let teenParkingTotal = 12;
  let adultParkingTotal = 15;
  let seniorsParkingTatal = 10;
  if (age < 0 || Number.isNaN(age)) {
    return -1;
  }

  if (isWeekend) {
    if (age >= 0 && age < 13) {
      return childrenParkingTotal + 3;
    } else if (age > 12 && age <= 17) {
      return teenParkingTotal + 3;
    } else if (age > 17 && age <= 59) {
      return adultParkingTotal + 3;
    } else if (age > 59) {
      return seniorsParkingTatal + 3;
    } else {
      return -1;
    }
  }

  if (!isWeekend) {
    if (age >= 0 && age < 13) {
      return childrenParkingTotal;
    } else if (age >= 13 && age <= 17) {
      return teenParkingTotal;
    } else if (age >= 18 && age <= 59) {
      return adultParkingTotal;
    } else if (age > 59) {
      return seniorsParkingTatal;
    } else {
      return -1;
    }
  }
}

console.log(getTicketPrice(34, true));

console.log(getTicketPrice(10, true));

console.log(getTicketPrice(14, true));

console.log(getTicketPrice(2, false));

console.log(getTicketPrice(38, false));
