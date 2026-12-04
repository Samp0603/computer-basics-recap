# Computer Basics Class Recap

## Project Overview

A standalone web application that allows an instructor
to record learner results after a computer basics class.

The instructor can enter the class date, select a result
for each fictional learner, save the recap and view
the total for each result category.

## Team Responsibilities

- Sam: Front-end development and user testing.
- Michael: Database design and SQL queries.
- Edward: Backend API and integration testing.

## Technologies

- HTML
- CSS
- JavaScript
- Node.js (proposed backend)
- Database (to be confirmed by the team)

## Front-End Features

- Class date input
- Class activity question
- 10 fictional learners
- Result dropdown menus
- Form validation
- Save Recap button
- Results summary
- Reload saved results
- Success and error messages

## Front-End Setup

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open public/index.html using Live Server.

## Testing Mode

The front end initially uses localStorage so it can be
tested without a backend or database.

In public/script.js:

    const useAPI = false;

Change this value to true when the backend API is ready
and the agreed API contract has been implemented.

## Proposed API Endpoints

- POST /api/recaps
- GET /api/recaps/latest

## Demo Acceptance Test

Enter 10 fictional learner results:

- 5 Independent
- 3 With help
- 2 Skipped

Save the recap and refresh the page.

The saved results and totals should remain available.

## Project Scope

Fictional learner information only.

No real resident data, login functionality, AI,
video collection or NexGenKlick integration.

## Team Development Instructions

See the [Backend and Database Integration Guide](API_GUIDE.md)
for data fields, API endpoints, JSON structures and
team responsibilities.