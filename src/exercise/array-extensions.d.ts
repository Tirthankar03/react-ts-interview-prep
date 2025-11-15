declare interface Array<T> {
  myMap<U>(callback: (value: T, index: number, array: T[]) => U): U[];
  myFilter(callback: (value: T, index: number, array: T[]) => boolean): T[];
  myReduce<U>(
    callback: (accumulator: U, currentValue: T, index: number, array: T[]) => U,
    initialValue?: U
  ): U;
}
