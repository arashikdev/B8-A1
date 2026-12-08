# Type Narrowing in TypeScript

## Introduction

Type Narrowing is an important concept in TypeScript. It helps us identify the exact type of a variable when it can have multiple types. It makes our code safer and easier to understand. Type Narrowing is very useful when we work with Union Types.

## Detailed Explanation

Suppose a function parameter can be either a `string` or a `number`. We need to check which type of value we are working with. TypeScript helps us do this using Type Narrowing.

### 1. Using typeof Operator

The `typeof` operator is used to check primitive data types. For example:

```ts
function printValue(value: string | number): void {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    } else {
        console.log(value * 2);
    }
}
```

Here, if the value is a string, it converts the text to uppercase. If the value is a number, it multiplies the number by 2.

### 2. Using instanceof Operator

The `instanceof` operator checks whether an object is an instance of a particular class.

```ts
function showDate(value: Date | string): void {
    if (value instanceof Date) {
        console.log(value.toISOString());
    } else {
        console.log(value.toUpperCase());
    }
}
```

Here, if the value is a Date object, it shows the date in ISO format. Otherwise, it converts the string to uppercase.

### 3. Using in Operator

The `in` operator checks whether a specific property exists in an object.

```ts
type Student = { name: string; age: number };
type Teacher = { name: string; subject: string };

function getInfo(person: Student | Teacher): void {
    if ("age" in person) {
        console.log(person.age);
    } else {
        console.log(person.subject);
    }
}
```

Here, if the object has an `age` property, TypeScript identifies it as a Student. Otherwise, it identifies it as a Teacher.

## Conclusion

Type Narrowing improves Type Safety in TypeScript. We can use the `typeof`, `instanceof`, and `in` operators to check and separate different types. It helps us write clean, safe, and easy-to-understand code. It also helps reduce runtime errors.