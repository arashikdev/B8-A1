# Generics and Promise in TypeScript

## Introduction

Generics are an important feature of TypeScript. They allow the same function or class to work with different data types. As a result, we do not need to create separate functions for different types of data. On the other hand, Promise helps us handle future results of asynchronous operations. When we use Generics and Promise together, we can maintain Type Safety in asynchronous code.

## Detailed Explanation

### 1. Understanding Generics

We usually use `<T>` to create a Generic. Here, `T` is a Type Parameter. It can accept different types when we call the function.

```ts
function wrapInArray<T>(value: T): T[] {
    return [value];
}

const stringArray = wrapInArray<string>("Hello");
const numberArray = wrapInArray<number>(100);
```

Here, the first function call creates a String Array, and the second function call creates a Number Array. The same function works with different data types.

### 2. Understanding Promise<T>

A Promise is an object that represents the future result or error of an asynchronous operation. A Promise has three states: Pending, Fulfilled, and Rejected.

```ts
function getUser(): Promise<string> {
    return new Promise<string>((resolve) => {
        setTimeout(() => {
            resolve("Ashik");
        }, 1000);
    });
}
```

Here, `Promise<string>` means that the Promise will return a String when it is successful. The `resolve()` function provides the successful result.

### 3. Using Generics with Async Functions

We can use Generics and Promise together to create reusable asynchronous functions.

```ts
async function fetchData<T>(data: T): Promise<T> {
    return data;
}

const user = fetchData<string>("Ashik");
const age = fetchData<number>(23);
```

Here, the same function accepts both String and Number data. It returns the result with the same data type through a Promise.

## Conclusion

Generics help us reuse code, and Promise helps us handle asynchronous operations. By using `Promise<T>`, we can define the type of a future result. Using these two concepts together makes it easier to build type-safe and maintainable applications.