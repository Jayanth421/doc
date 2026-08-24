---
label: Functions
language: Python
category: Basics
difficulty: Beginner
tags:
  - Python
  - functions
  - reusable-code
order: 2
description: Learn how Python functions help you write reusable logic.
---
# Functions in Python

## Introduction

Functions let you group code into reusable blocks.

## What you will learn

- Define a function
- Call a function
- Pass arguments
- Return values

## First example

```python
def greet(name):
    return f"Hello, {name}!"

print(greet("Ada"))
```

## Explanation

Functions make code easier to read and maintain.

## Syntax

```python
def function_name(parameters):
    # logic
    return value
```

## Best practices

- Keep functions small
- Use clear names
- Return meaningful values

## Practice

```python
def square(number):
    return number * number

print(square(6))
```

## Next topic

[Loops](/languages/python/loops.md)

[Previous](/languages/python/variables.md)