# Angular Issues Tracker - Coding Assessment

## Task Overview

You have 30 minutes to complete the Issues List functionality in this Angular application.

---

## What You Need to Do

### 1. Display Issues in a Table
The issues list currently shows no data. You need to:
- Get issues from the IssueService
- Display them in the table using Angular directives
- Show all issue fields: ID, Title, Priority, Status, Created Date

### 2. Implement Search Functionality
The search box at the top doesn't work. You need to:
- Connect the search input to the component
- Filter issues based on what the user types
- Search should look in: title, description, and status fields
- Search should be case-insensitive
- Show "No issues found" when search returns no results

### 3. Implement Sort Functionality
The sort dropdown doesn't work. You need to:
- Connect the dropdown to the component
- Sort issues based on the selected option
- Support all 4 sort options:
  - **Priority**: Show Critical issues first, then High, Medium, Low
  - **Date Created**: Show newest issues first
  - **Title**: Sort alphabetically A to Z
  - **Status**: Sort alphabetically A to Z

### 4. Add Navigation
Clicking on issue titles and View buttons should navigate to the detail page, but currently nothing happens. You need to:
- Make the issue title clickable
- Make the View button clickable
- Both should navigate to the issue detail page

### 5. Make Everything Work Together
Search and Sort should work at the same time:
- If you search for "open" and sort by "Priority", it should show only open issues sorted by priority
- The counter should show "Showing X of Y issues" correctly

---

## Files to Modify

You only need to edit these two files:

**File 1:** `src/app/components/issue-list/issue-list.component.ts`
- This is where you write the logic

**File 2:** `src/app/components/issue-list/issue-list.component.html`
- This is the template where you display the data

Look for TODO comments in both files - they will guide you.

---

## How to Test Your Work

### Test 1: Display
- Open the app in your browser
- You should see 6 issues in a table
- All fields should be visible

### Test 2: Search
- Type "login" in the search box → Should show 1 issue
- Type "open" in the search box → Should show all open issues
- Type "xyz" in the search box → Should show "No issues found"
- Clear the search → Should show all 6 issues again

### Test 3: Sort
- Select "Priority" from dropdown → Critical issues appear first
- Select "Date Created" → Newest issues appear first
- Select "Title" → Issues sorted A to Z
- Select "Status" → Statuses sorted A to Z

### Test 4: Navigation
- Click on an issue title → Should go to that issue's detail page
- Click the "View" button → Should go to that issue's detail page
- The detail page should show the issue information

### Test 5: Combined Features
- Type "progress" in search
- Change sort to "Title"
- Should show only matching issues, sorted by title
- Counter should say "Showing 2 of 6 issues" (or similar)

---

## Technical Requirements

### Use These Technologies
- RxJS for reactive data streams
- Reactive Forms for the search and sort controls
- Angular directives for displaying and iterating data
- Angular Router for navigation

### Important Points
- Clean up subscriptions to avoid memory leaks
- Don't modify the service or model files
- Make sure there are no console errors
- The app should compile without errors

---

## What Success Looks Like

When you're done:
- ✅ All 6 issues display in the table
- ✅ Search filters the list in real-time
- ✅ Sort changes the order correctly
- ✅ Clicking titles/buttons navigates to detail page
- ✅ Search and sort work together
- ✅ No errors in the browser console
- ✅ Code is clean and readable

---

## Getting Started

1. Open the project in your code editor
2. Look at `src/app/components/issue-list/issue-list.component.ts`
3. Look at `src/app/components/issue-list/issue-list.component.html`
4. Search for "TODO" comments
5. Start implementing!

---

## Time Management Suggestion

- Minutes 0-5: Read this document and understand the requirements
- Minutes 5-15: Implement the TypeScript component logic
- Minutes 15-25: Complete the HTML template
- Minutes 25-30: Test everything works

---

## Rules

**You CAN:**
- Look at other files in the project for reference
- Check the Issue model to see available properties
- Check the IssueService to see available methods
- Test your code frequently

**You CANNOT:**
- Modify the service files
- Modify the model files
- Use external libraries (everything you need is included)
- Ask for help with implementation

---

## Evaluation

You will be evaluated on:
- **Does it work?** All features function correctly
- **Is it clean?** Code is readable and well-organized  
- **Is it correct?** Proper use of Angular and RxJS patterns
- **Is it complete?** All requirements met

---

## Need Help?

If you're stuck on where to start:
- The TODO comments in the code files will guide you
- The IssueService has a `getIssues()` method you can use
- The Issue model shows what properties each issue has
- The search and sort form controls are already created for you

---

**Time Limit: 30 minutes**

**Good luck!**
