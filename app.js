const compareRobots = (robot1, robot2) => {
  const robot1_length = Object.keys(robot1).length
  const robot2_length = Object.keys(robot2).length

  if (robot1_length === 1 && robot2_length === 1) { return true }

  if (robot1_length > robot2_length || robot1_length < robot2_length) { return false }   

  for (const key1 in robot1) {
    if (key1 === 'serialNo') {
      continue
    }
    for (const key2 in robot2) {
      if (key2 === 'serialNo') {
        continue
      } else if (robot1[key1] !== robot2[key2] || key1 !== key2) {
        return false
      }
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
// compareRobots(mike, charlie); // false

// console.log(Object.keys(steve).length);