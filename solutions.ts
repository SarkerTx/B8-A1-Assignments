function multiplyValue(value: number, multiplier?: number): number {
  if (multiplier !== undefined) {
    return value * multiplier;
  } else {
    return value * 2;
  }
}

type InputValue = string | number | boolean;

function processInput(value: InputValue): string | number {
  if (typeof value === "string") {
    const cleanedText: string = value.trim().toLowerCase();
    return cleanedText;
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    if (value === true) {
      return "Active";
    } else {
      return "Inactive";
    }
  }
}

function formatCoordinate(
  coordinate: readonly [
    latitude: number,
    longitude: number,
    locationName: string,
  ],
): string {
  const latitude: number = coordinate[0];
  const longitude: number = coordinate[1];
  const locationName: string = coordinate[2];
  return `Location: ${locationName} (${latitude}, ${longitude})`;
}

function concatenateArrays<T>(...arrays: T[][]): T[] {
  const combinedArray: T[] = [];
  for (let i: number = 0; i < arrays.length; i++) {
    const currentArray: T[] = arrays[i];
    for (let j: number = 0; j < currentArray.length; j++) {
      combinedArray.push(currentArray[j]);
    }
  }
  return combinedArray;
}

interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

function getPopularCourses(courses: Course[], minStudents: number): Course[] {
  const popularList: Course[] = [];
  for (let i: number = 0; i < courses.length; i++) {
    const singleCourse: Course = courses[i];
    if (
      singleCourse.isPublished === true &&
      singleCourse.students >= minStudents
    ) {
      popularList.push(singleCourse);
    }
  }
  return popularList;
}

function pluckValues<T, K extends keyof T>(items: T[], key: K): T[K][] {
  const extractedValues: T[K][] = [];
  for (let i: number = 0; i < items.length; i++) {
    const currentItem: T = items[i];
    extractedValues.push(currentItem[key]);
  }
  return extractedValues;
}

class Employee {
  protected name: string;
  private baseSalary: number;

  constructor(name: string, baseSalary: number) {
    this.name = name;
    this.baseSalary = baseSalary;
  }

  getDetails(): string {
    return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
  }
}

class Manager extends Employee {
  private department: string;

  constructor(name: string, baseSalary: number, department: string) {
    super(name, baseSalary);
    this.department = department;
  }

  getRoleInfo(): string {
    return `Manager of ${this.department}: ${this.name}`;
  }
}

async function validateAgeAsync(age: number): Promise<string> {
  return new Promise<string>(
    (
      resolve: (value: string) => void,
      reject: (reason?: Error) => void,
    ): void => {
      if (age < 18) {
        reject(new Error("Access Denied: Must be 18 or older"));
      } else {
        setTimeout((): void => {
          resolve("Access Granted");
        }, 1000);
      }
    },
  );
}
