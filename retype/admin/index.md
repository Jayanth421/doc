---
label: "Admin"
icon: gear
---
# Content Admin

This section documents the admin workflow for maintaining the developer knowledge platform.

## Admin workflow

1. Add a new language folder under `/languages/`
2. Create a landing page for the language
3. Create topic and lesson pages under the relevant category folder
4. Add metadata such as title, description, language, category, difficulty, and tags
5. Reorder lessons by updating the `order` field
6. Publish new lessons by placing them in the project and rebuilding the site

## Suggested content structure

```text
/docs
  /languages
    /python
      /basics
      /advanced
      /projects
    /javascript
      /basics
    /java
    /go
    /rust
    /sql
```

## Content metadata template

```yaml
---
label: Variables
title: Variables in Python
description: Understand Python variables, assignment, and type basics.
language: Python
category: Basics
difficulty: Beginner
order: 1
tags:
  - python
  - variables
  - syntax
lastUpdated: 2026-08-25
---
```

## Admin actions

- Add language
- Add category
- Add topic
- Create lesson
- Edit lesson
- Delete lesson
- Reorder lessons
- Add code examples
- Add images
- Add links
- Set tags and difficulty
- Publish or unpublish content

## Content governance

- Keep content in Markdown files under the project repository
- Use Git as the source of truth
- Avoid storing secrets or API keys in frontend files
- Keep metadata consistent across pages
- Use simple naming conventions for new lessons

## Quick example

```md
# Variables in Python

## Introduction
Variables store values for later use.

```python
name = "Ada"
print(name)
```
```

## Maintenance checklist

- Check links before publishing
- Confirm metadata is complete
- Verify examples compile or match the topic
- Keep descriptions concise and searchable
- Use consistent topic naming
