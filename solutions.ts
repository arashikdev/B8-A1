const multiplyValue = (firstNumber: number, secondNumber: number = 2): number => {
    return firstNumber * secondNumber;
};



const processInput = (value: string | number | boolean): string | number => {
    if (typeof value === "string") {
        return value.trim().toLowerCase();
    }
    else if (typeof value === "number") {
        return value * 10;
    }
    else {
        return value ? "Active" : "Inactive";
    }
}; 



type Coordinate = readonly [number, number, string];

function formatCoordinate(cord: Coordinate): string {
    const [latitude, longitude, location] = cord;

    return `Location: ${location} (${latitude}, ${longitude})`;
}




function concatenateArrays<T>(...arrays: T[][]): T[] {
  const finalArray: T[] = [];

  for (const array of arrays) {
    finalArray.push(...array);
  }

  return finalArray;
}

