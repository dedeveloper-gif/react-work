# Smart School Learning and National Examination Revision Platform

**Student:** [Your full name]
**Class:** [Your class]
**Module:** React Development with Next.js (L5 SOD Vacation Innovation Challenge)
**Repository:** https://github.com/dedeveloper-gif/react-work

## Overview

A web application built with Next.js, React, TypeScript and Tailwind CSS that helps students revise for national examinations. Students can browse subjects, read learning topics, search practice questions, take interactive quizzes with automatic marking, and track their progress.

## Features

- Home page with navigation
- Subjects page displaying subject cards
- Dynamic subject pages (`/subjects/[id]`) with at least three learning topics per subject
- Practice questions page with search and subject filtering
- Interactive quiz with answer selection, automatic marking and percentage score
- Progress tracking stored in the browser (`localStorage`)
- Responsive layout for phones, tablets and computers

## Technologies Used

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- localStorage for progress persistence

## Project Structure
app/
page.tsx Home page
subjects/page.tsx Subjects list
subjects/[id]/page.tsx Dynamic subject page
practice/page.tsx Practice questions with search and filter
quiz/page.tsx Interactive quiz
progress/page.tsx Progress dashboard
components/
Navbar.tsx
SubjectCard.tsx
QuestionCard.tsx
Quiz.tsx
data/
subjects.ts Subjects and learning topics
questions.ts Practice question bank
utils/
progress.ts Save/read quiz results from localStorage

## How to Run the Project

1. Clone the repository:
git clone https://github.com/dedeveloper-gif/react-work.git 
# through this github link and remember to install all dependencies

## Data Source

The practice questions and learning topics in this project are original study material written for revision. They are not official national examination questions.

## Screenshots

will be in the public folder 

## Author

[RUGWIRO HIRWA ALDO AMI TRESOR] — [L5SODA ]
World Mission High School