---
label: "Content Editor"
icon: pencil
---
# Content Editor Guide

Use this page as the content authoring checklist for new lessons and language pages.

## Editor workflow

### 1. Create a new page
Create a Markdown file under the target language folder.

```text
/languages/python/basics/variables.md
```

### 2. Add frontmatter
Always include metadata for filtering and ordering.

```yaml
---
label: Variables
language: Python
category: Basics
difficulty: Beginner
order: 1
title: Variables in Python
description: Learn how variables work in Python.
tags:
  - python
  - variables
  - basics
---
```

### 3. Add lesson structure
Use a consistent lesson format:

1. Introduction
2. What you will learn
3. Prerequisites
4. Setup
5. First example
6. Explanation
7. Syntax
8. Examples
9. Common mistakes
10. Best practices
11. Practice questions
12. Mini project
13. Next topic

### 4. Include code blocks
Use fenced code blocks with the correct language tag.

```python
print("Hello from Python")
```

### 5. Save and rebuild
After editing, rebuild the site with `retype build` and review the output locally.

## Example lesson file

```md
---
label: Variables
language: Python
category: Basics
difficulty: Beginner
order: 1
---

# Variables in Python

Variables store values used later in a program.

```python
name = "Alice"
print(name)
```
``` 

## Recommended naming conventions

- lowercase folder names
- descriptive filenames
- consistent lesson order values
- concise tags and titles

## Publishing checklist

- page has a title
- page has description
- page has category and difficulty
- code examples are correct
- links are valid
- order is set correctly
