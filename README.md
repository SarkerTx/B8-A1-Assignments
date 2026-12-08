# TypeScript Fundamentals & OOP Practice

This repository contains my solutions for the TypeScript practice assignment along with two short beginner guides covering TypeScript compilation and Object-Oriented Programming (OOP) access modifiers.

## Project Structure

- `solutions.ts` - Contains all the required TypeScript functions, interfaces, and classes.
- `access-modifiers.md` - A beginner-friendly blog post explaining `public`, `private`, `protected`, and `readonly` in TypeScript classes.
- `typescript-compiles-code.md` - A short guide explaining how TypeScript compiles `.ts` files into JavaScript and the role of `tsconfig.json`.
- `ts-workflow.png` - Diagram illustrating the TypeScript compilation process.
- `tsconfig.json` - TypeScript compiler configuration file.

## What's Inside `solutions.ts`

1. **`multiplyValue`**: Multiplies a number by an optional multiplier (uses `2` as the default if none is given).
2. **`processInput`**: Accepts a union type (`string | number | boolean`) and returns a formatted result based on its type.
3. **`formatCoordinate`**: Reads a `readonly` tuple containing latitude, longitude, and a location name and returns a formatted string.
4. **`concatenateArrays`**: A generic function that combines multiple arrays of the same type into one array.
5. **`getPopularCourses`**: Filters a list of `Course` objects to return only published courses that meet a minimum student count.
6. **`pluckValues`**: Uses generics and `keyof` to pull out all values for a specific property from an array of objects.
7. **`Employee` & `Manager` Classes**: Demonstrates class inheritance, `super()`, and access modifiers (`protected` and `private`).
8. **`validateAgeAsync`**: Uses a `Promise` to check age asynchronously—resolving after 1 second if 18 or older, or rejecting with an error if under 18.

## Blog Posts

- **[Understanding Access Modifiers in TypeScript OOP](./access-modifiers.md)**: Explains how `public`, `private`, `protected`, and `readonly` protect class data with a `User` class example[cite: 1].
- **[How TypeScript Compiles Code and the Role of `tsconfig.json`](./typescript-compiles-code.md)**: Walks through how the TypeScript LSP and `tsc` CLI turn `.ts` files into runnable JavaScript using `tsconfig.json`[cite: 2].

## How to Run Locally

1. **Install dependencies** (if TypeScript is not already installed):
   ```bash
   npm install
