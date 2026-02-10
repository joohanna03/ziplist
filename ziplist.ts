function zipList(list1 : unknown[], list2: unknown[]) : unknown[] {
  const result = [];
  for (let i = 0; i < list1.length; i++) {
    result.push(list1[i]);
    result.push(list2[i]);
  }
  return result;
}

console.log(zipList(['a', 'b', 'c'], [1, 2, 3]));
console.log(zipList([1, 3, 5], [2, 4, 6]));

function zipListTheFunctionalWay(list1 : unknown[], list2: unknown[]) : unknown[] {
  return list1.reduce<unknown[]>((result, current, index) => {
    result.push(current);
    result.push(list2[index]);
    return result;
  }, []);
}

console.log(zipListTheFunctionalWay(['a', 'b', 'c'], [1, 2, 3]));
