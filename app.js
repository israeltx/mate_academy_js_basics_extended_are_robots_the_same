const compareRobots = (robot1, robot2) => {
  const robot1_filtered = Object.keys(robot1).filter(key => key !== 'serialNo')
  const robot2_filtered = Object.keys(robot2).filter(key => key !== 'serialNo')

  if (robot1_filtered.length !== robot2_filtered.length) { return false }

  for (const key of robot1_filtered) {
    if (!robot2_filtered.includes(key)) {
      return false
    } else if (robot1[key] !== robot2[key]) {
      return false
    }
  }

  return true
};

// Test cases
const charlie = { serialNo: 1, chipVer: 12 };
const lordy = { serialNo: 2, chipVer: 12 };
const paul = { serialNo: 3, chipVer: 15 };
const mike = { serialNo: 4, chipVer: 12, wheels: 1 };
const max = { serialNo: 5, engineVer: 12 };
const steve = { serialNo: 6 };

console.log(compareRobots(charlie, lordy)); // true
console.log(compareRobots(paul, charlie));  // false
console.log(compareRobots(mike, charlie));  // false
console.log(compareRobots(max, charlie));   // false
console.log(compareRobots(mike, charlie)); // false
