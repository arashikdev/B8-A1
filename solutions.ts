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






interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

const getPopularCourses = (
  courses: Course[],
  minStudents: number
): Course[] => {
  const filteredCourses: Course[] = [];

  for (const item of courses) {
    if (item.isPublished && item.students >= minStudents) {
      filteredCourses.push(item);
    }
  }

  return filteredCourses;
};

const courses: Course[] = [
  { title: "JavaScript Basics", students: 150, isPublished: true },
  { title: "React Development", students: 200, isPublished: false },
  { title: "HTML & CSS", students: 45, isPublished: true },
  { title: "Node.js Mastery", students: 95, isPublished: true }
];

console.log(getPopularCourses(courses, 80));