
// custom map

Array.prototype.myMap = function (
  callback: (arg0: any, arg1: number, arg2: any[]) => any
) {
  let result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }
  return result;
};

// Example usage:
const nums = [1, 2, 3, 4];
const squared = nums.myMap((num: number) => num * num);
console.log(squared); // [1, 4, 9, 16]

// custom filter
Array.prototype.myFilter = function (
  callback: (arg0: any, arg1: number, arg2: any[]) => any
) {
  let result = [];
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};

// Example usage:
const evenNums = nums.myFilter((num) => num % 2 === 0);
console.log(evenNums); // [2, 4]



Array.prototype.myReduce = function <T, U>(
  callback: (accumulator: U, currentValue: T, index: number, array: T[]) => U,
  initialValue?: U
): U {
  let accumulator: U =
    initialValue !== undefined ? initialValue : (this[0] as unknown as U);
  let startIdx = initialValue !== undefined ? 0 : 1;

  for (let i = startIdx; i < this.length; i++) {
    accumulator = callback(accumulator, this[i], i, this);
  }

  return accumulator;
};

// Example usage:
// const nums = [1, 2, 3, 4];
const sum = nums.myReduce((acc, num) => acc + num, 0);
console.log(sum); // 10
