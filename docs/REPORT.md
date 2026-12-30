# Technical Report — Smart School Learning and National Examination Revision Platform

**Student:** [RUGWIRO HIRWA ALDO AMI TRESOR]
**Class:** [L5SOD A]
**Module:** React Development with Next.js

## 1. Introduction

it is a student revision application program that help students learn discover practice and track their progress within one application to help them prepare for national examination it was designed basically and user friendly to help anyone 

## 2. Application Architecture

### 2.1 Pages

- `/` — Home page
- `/subjects` — Displays all subjects
- `/subjects/[id]` — Dynamic page showing one subject and its topics
- `/practice` — Practice questions with search and subject filter
- `/quiz` — Interactive quiz with automatic marking
- `/progress` — Dashboard showing saved results

### 2.2 Components

- `Navbar` — Site navigation
- `SubjectCard` — Reusable card receiving subject data through props
- `QuestionCard` — Reusable question display
- `Quiz` — Interactive quiz logic with state

### 2.3 Data

- `data/subjects.ts` — Subjects and learning topics
- `data/questions.ts` — Practice questions
- `utils/progress.ts` — Save and read quiz results

## 3. How Each Required Feature Works

### 3.1 Subjects and Learning Materials
[Explain how `SubjectCard` uses props and `.map()`.]


### 3.2 Dynamic Routes
[Explain how `[id]` works and how `subjects.find()` id helps to identify or find the component uniquily without searching it manually which takes a lot of time ]

### 3.3 Search and Filtering
[Explaination on how  `useState`, `.filter()`, and combining search + subject conditions with `&&`. when you want to search for a current thing you want you gotta search and this functions will help you acquire it basically ]

### 3.4 Interactive Quiz and Automatic Marking
[Explain `currentIndex`, `selectedAnswer`, `score`, `finished`, and how the quiz moves between questions.]

### 3.5 Progress Tracking
[Explain `localStorage`, `useEffect`, and how the dashboard calculates averages. Local storag on the browser helps track how many quiz and progress you covered ]

## 4. Challenges and Solutions


1. Duplicate question IDs caused a React key warning. Solution: ...
2. A component needed `"use client"` because it used `useState`. Solution: ...
3. Combining two versions of Practice questions 
4. skill limitation of what i didn't study or cover which required me to use ai tools 
5. page mixing or file 
6. import problems

## 5. Limitations

Based on how the project were made basically without consulting quality assuarance or user needs or requirement research so it lacks alot of tools but as the time comes and progress comes we will receive customer nedds and try to interact them within the project . and it can't work perfectly as track progress everytie cause it is using local storage on the browser so it is hard to track students record when the browser or application goes down which will resul into lack data .

## 6. Conclusion

Within this vacation practice i was able to cover react and next js basics to build an interactive web application and use some features like usestate ,... 