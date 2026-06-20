This web app allows educational professionals in a school or school district to add resources and professional learning opportunities and have others access the resources and register for the opportunities.

The app consists of the following pages and backend pieces:
Shell (shell.js)
Header Banner and Menu items
Welcome (welcome.js and welcomeAdmin.js)
Content edited by admin users in the Admin (admin.js) panel
Admin
Functions, lists, and data only available to designated users in the district separated by tabs
Admin Tabs:
Users
Whitelisted Domains
Saved to Firebase Collection: settings > access > whitelistedDomains
Whitelisted External Google Addresses
Saved to Firebase Collection: settings > access > whitelistedExternalEmails
User List
List of Google users who sign in to using the app saved to Firebase collection: users
Schools/Departments (no Firebase Collection has been created yet)
A list of schools and departments in the district and the list of top-level users who can edit all sessions and courses for it and see all the data associated with it. The most-top-level is a “District (All)” with the users who can edit and view all data for all across the district.
The school and department list (except the “District (All)” option) is also populate form options where School/Department is a question.
Form Options (no Firebase Collection has been created yet)
These are editable options that populate form options where questions for the following are asked:
Grades
Pre-K
Kindergarten
1st Grade
2nd Grade
3rd Grade
4th Grade
5th Grade
6th Grade
7th Grade
8th Grade
9th Grade
10th Grade
11th RGrade
12th Grade
Content Areas
Mathematics
Science
Social Studies
English Language Arts
Arts
Healthful Living
World Languages
CEUS
Literacy
Content
General
Leadership
PL Evaluation Questions (no Firebase Collection has been created yet)
These are the evaluation Likert questions added to the participant forms (synchronous and asynchronous) for attendance/evaluation. 
Resources (no Firebase Collection has been created yet)
These are the settings for the Resources catalog.
Types of resources and the color of each card’s headers based on category.
List of users (lower case addresses) who can approve and edit resources information in the resources catalog.
Welcome
Saved to Firebase Collection: settings > welcomePage > fields
Rich text editors for editing the Welcome page content.
Integrations (no Firebase Collection has been created yet)
Keys for external API integrations
Google PL Calendar ID
T.ly API Token
Sched API Token
Resources (no Firebase Collection has been created yet)
A searchable catalog of resources (Google docs, website, videos, etc.)
Each resource appears as a Bootstrap card with this information:
Header (bg color comes from Admin > Resources/Firebase collection


Title of resource
Tags of resource- type of resource, content area, grades


Body of Card
Description of resource
Grades: 9th Grade; 10th Grade; 11th Grade; 12th Grade
Content Areas: Social Studies
Resource ID: OCS-Resource-7d584c6c1e28
Approval Status: Approved
Resource URL: https://docs.google.com/document/xxxx
Buttons:
Edit (for authors, school/department top-level users, admins)
Deny (approvers from Admin > Resources tab)
Share (opens an email editor to send the resource)
Like(allows users to indicate they like a resource)
Comment (allows users to comment on a resource but not visible to other users except authors, top-level users, and admins)
Open Resource (opens the resource in a new browser tab)
Filters at the top of the catalog are:
Text (Search title, description, URL, or resource ID)
View (dropdown)
Liked
Needs approval (only seen by approvers)
Resource Type (dropdown)
Comes from Admin > Resource tab/Firebase collection
Audience (Grades) Dropdown
Comes from Admin > Form Options/Firebase collection
All Grades dropdown
Comes from Admin > Form Options/Firebase collection
Audience (Content Areas)
Comes from Admin > Form Options/Firebase collection
An Add Resource button that launches a Bootstrap modal with a form asking questions:
Resource ID (to be set on the backend)
Resource Title
Resource Description
Resource Type (Select…)
Resource URLhttps://...
I confirm this resource is available/shared with all in the district and it is only editable by the authors. (checkbox)
Audience (Grades)
Audience (Content Areas)
Submit button (need a Delete button for when the Edit button is clicked in card)
Add PL > Synchronous
Page title: Add Professional Learning (Synchronous)
Use this page to add synchronous (i.e. real-time) professional learning sessions. Use the filters to find, edit, copy, or delete previously added sessions.
Search Filters:
Date (mm/dd/yyyy)
Text (Search title, description, session ID, location, or audience)
Provider (school or department) dropdown
Session Type dropdown (Online or In-Person)
A Clear button (“X”) on each filter and a Clear All button as well.
A Bootstrap card for each session. Cards are sorted by default from most recent to oldest.
A set of buttons above cards to toggle:
My Sessions
All Sessions
Sort Date (Z to A/A to Z)
A count of Sessions listed
Card Contents:
IRIS: Executive Functions (Part 2) : Strategies to Improve Students' Academic Performance
(4/28/2026, 1:00 PM to 4:00 PM)
This companion to the Executive Functions (Part 1) module reiterates the importance of teachers providing explicit instruction to students with executive function difficulties on the use of effective strategies. It then overviews a number of these strategies: graphic organizers, note-taking, mnemonics, organizing materials, time management, comprehension strategies, and self-regulation strategies.
Session ID: OCS-Sync-ae1309cd8cf1
Find PL Link: Open in Find PL
Session Date & Time: 4/28/2026, 1:00 PM to 4:00 PM, 3 hours
Location: Open Link (Online)
Provider: Curriculum & Instruction Department
Participant Capacity: 100
Audience (Schools and/or Departments): Curriculum & Instruction Department
Audience (Grades): Kindergarten; 1st Grade; 2nd Grade
Audience (Content Areas): Social Studies; English Language Arts
CEUs: Literacy
Presenters: jaustinwilliamson@gmail.com; jerry.a.williamson@gmail.com
Submitted By: jaustinwilliamson@gmail.com (4/14/2026 7:41 PM) | Last updated by jaustinwilliamson@gmail.com at 10:03 AM on 4/16/2026.
Attendance & Evaluation Form Link: https://t.ly/RElrY *created by the shortening service t.ly
Attendance & Evaluation Form QR Code (copy and paste into your presentation): Open QR Code *created by the shortening service t.ly

Buttons:
Edit
Copy (launches modal pre-populating the form with date and time empty)
Delete (launches modal asking for delete confirmation and a delete button)
An Add Synchronous Learning button
Launches Bootstrap modal with embedded form with these questions:
Session ID (created on backend for new sessions)
Session Title
Session Description
Provider (School or Department)
CEUs (checkboxes- Literacy, Content, General, Leadership)
Subtext- CEU amount is evenly distributed among multiple areas, if applicable. Each hour equals .1 CEU. If two CEU areas are selected, for instance, each area would get .05 CEUs.
Session Date (mm/dd/yyyy)
Start Time (--:-- –)
End Time (--:-- –)
Session Duration (Hours)
Subtext- The number of hours dedicated to learning. For instance, if the session is from 8 AM to 4 PM with an hour for lunch, the session duration would be 7 hours.
Session Type (Online or in-Person)
Audience (Schools and/or Departments) checkboxes:
From Admin > Form Options tab
Audience (Grades) checkboxes:
From Admin > Form Options tab
Audience (Content Areas) checkboxes:
From Admin > Form Options tab
Participant Capacity dropdown:
Limited (if selected shows Participant Capacity field)
Session Materials field
Subtext- Add a URL to the your web site, Google Document, Slides, Folder or wherever you store your materials for this session.
Presenters (dynamic Add Presenter button)
Presenter 1 Email Address
Submit button
Add PL > Asynchronous
Page Title: Add Professional Learning (Asynchronous)
Subtext- Use this page to add asynchronous (self-paced) professional learning courses. Use the filters to find, edit, copy, or delete previously added courses.
A searchable catalog of synchronous learning sessions sorted from those scheduled most recent to oldest.
Search filters at the top of the catalog include:
Search Filters:
Text (Search course title, description, course ID, provider, audience, or facilitators)
Provider (school or department)
A Clear button (“X”) on each filter and a Clear All button as well.
A Bootstrap card for each courses. Cards are sorted by default in alpha order.
A set of buttons above cards to toggle:
My Courses
All Courses
A count of Courses  listed
Each card shows:
Preparing for Earth Day: Environmental Learning Resources for Lesson Planning
Get ready to energize your Earth Day instruction with free, high‑impact resources created through the Environmental Education Initiative and powered by Discovery Education’s mission‑aligned partners, Itron and NEEF. This edWebinar brings together corporate partners and an experienced classroom educator for a dynamic conversation about real‑world environmental learning and practical classroom application.
Show less/Show More
Course ID: OCS-Async-a45addbd6400
Provider: Curriculum & Instruction Department
CEUs: Content
CEU Amount: 1
Participant Capacity: Unlimited
Schools/Departments: District-Level (All)
Grades: Pre-K; Kindergarten; 1st Grade; 2nd Grade; 3rd Grade; 4th Grade; 5th Grade; 6th Grade; 7th Grade; 8th Grade; 9th Grade; 10th Grade; 11th Grade
Content Areas: Science
Course URL: Open Link
Evidence Requirements: You will receive a certificate in your email once you have completed the webinar. Upload it via the form to receive credit.
Facilitators: jaustinwilliamson@gmail.com
Buttons:
Edit (launches modal pre-populating the form)
Copy (launches modal pre-populating the form with date and time empty)
Delete (launches modal asking for delete confirmation and a delete button)
An Add Synchronous Learning button
Launches Bootstrap modal with embedded form with these questions:
Add Asynchronous Course
Course ID (created on backend)
Course Title
Course Description
Subtext- Please describe the course, its goals, what participants can expect, and what evidence they will need to submit to gain credit.
Course Completion Evidence Requirements
Subtext- List what participants must submit to receive credit (for example: reflection, artifact, quiz, certificate, etc.).
Provider (School or Department)
CEUs
CEU Amount
Subtext- 1 hour = 0.1 CEUs.
Audience (Schools and/or Departments) checkboxes:
From Admin > Form Options tab
Audience (Grades) checkboxes:
From Admin > Form Options tab
Audience (Content Areas) checkboxes:
From Admin > Form Options tab
Participant Capacity dropdown:
Limited (if selected shows Participant Capacity field)
Course URL (https://…)
Facilitators
Facilitator 1 Email Address
Add Facilitators button dynamically
PL Data Dashboard
This page shows data submitted by participants of the synchronous sessions and asynchronous courses form.
Page Title: PL Data Dashboard
Subtext- View attendance, evidence, and evaluation data across professional learning you have access to.
Filters for data: 
Start Date (mm/dd/yyyy)
Professional Learning (a list of session and course titles)
PL Type (Synchronous vs Asynchronous)
Provider (school or department)
Text (Search title, description, provider, or ID)
Clear button for each filter and a Clear All button.
Summary at the top. 
Summary
PL included: #
Responses: #
Unique Attendees: #
Pie chart for each likert evaluation question
Bulleted List of attendees
Bulleted List of comments
Find PL > Synchronous (no Firebase Collection has been created yet)
Page title: Find Professional Learning (Synchronous)
Filters:
Date (mm/dd/yyyy)
Text (Search all fields (title, description, session ID, provider, audience, etc.))
Registrations (All Sessions/My Registrations)
Clear button for each filter and a Clear All Button
Session Cards Content
AFIRM: Social Narratives (SN)
(4/27/2026, 1:00 PM to 3:00 PM)
Interventions that describe social situations in order to highlight relevant features of a target behavior or skill and offer examples of appropriate responding.
Session ID: OCS-Sync-8MRZL5J8S
Session Date & Time: 4/27/2026, 1:00 PM to 3:00 PM, 2 hours
Location: Open Link (Online)
Provider: Cedar Ridge High School
Participant Capacity: 100 (1 participant registered)
Audience (Schools and/or Departments): Cedar Ridge High School
Audience (Grades): Kindergarten
Audience (Content Areas): Mathematics; Science; Social Studies; English Language Arts; Arts; Healthful Living; World Languages
CEUs: Literacy; General
Presenters: jerry.williamson@orange.k12.nc.us
Register/Unregister Button
 Find PL > Asynchronous (no Firebase Collection has been created yet)
Page title: Find Professional Learning (Asynchronous)
Subtext- Browse asynchronous courses and submit completion evidence when you finish a course.
Filter:
Text (Search title, description, provider, audience, or URL)
Clear button
Course cards:
Header title: Preparing for Earth Day: Environmental Learning Resources for Lesson Planning
Get ready to energize your Earth Day instruction with free, high‑impact resources created through the Environmental Education Initiative and powered by Discovery Education’s mission‑aligned partners, Itron and NEEF. This edWebinar brings together corporate partners and an experienced classroom educator for a dynamic conversation about real‑world environmental learning and practical classroom application.
Show More/Show less
Course ID: OCS-Async-a45addbd6400
Provider: Curriculum & Instruction Department
CEUs: Content
CEU Amount: 1
Participant Capacity: Unlimited
Schools/Departments: District-Level (All)
Grades: Pre-K; Kindergarten; 1st Grade; 2nd Grade; 3rd Grade; 4th Grade; 5th Grade; 6th Grade; 7th Grade; 8th Grade; 9th Grade; 10th Grade; 11th Grade
Content Areas: Science
Course URL: Open Link
Facilitators: jaustinwilliamson@gmail.com
Buttons:
Open Course (opens in a new browser tab)
Submit Completion Evidence (launches modal with embedded form)
Submit Completion Evidence
Course ID
Course Title
Evidence Requirements (read only from asynchronous add pl)
You will receive a certificate in your email once you have completed the webinar. Upload it via the form to receive credit.
Facilitators ((read only from asynchronous add pl)
School/Department (of participant)
Evidence URL/Upload Evidence button  (Link to your evidence (Google Drive file/folder, document, slides, etc.).
Notes (optional) *Any additional context for your submission...
Course Evaluation Questions
Select one rating from 1 to 4 (1 = Poor; 4 = Excellent).
Likert questions from Admin > Evaluation Questions tab
Evaluation Comments (optional)
Calendar (no Firebase Collection has been created yet)
A page with an embedded Google Calendar.
Each event on the calendar has Synchronous card info:
AFIRM: Antecedent-Based Interventions (ABI)
Wednesday, April 22·1:00 – 3:00pm
https://meet.google.com
notes
Arrangement of events or circumstances that precede an activity or demand in order to increase the occurrence of a behavior or lead to the reduction of the interfering behaviors.


Session ID: OCS-Sync-1GTHUIVCM
Session Date & Time: 04/22/2026, 1:00 PM to 3:00 PM, 2 hours
Location: Open Link (Online)
Provider: Pathways Elementary School
Participant Capacity: 100
Audience (Schools and/or Departments): Pathways Elementary School
Audience (Grades): Kindergarten; 1st Grade; 2nd Grade
Audience (Content Areas): Mathematics; Science; Social Studies; English Language Arts
CEUs: General
Presenters: jerry.williamson@orange.k12.nc.us

PL Attendance & Evaluation (not shown in menu and(no Firebase Collection has been created yet)
This page shows a form for participants to complete and submit to earn credit and evaluate their learning sessions.
User address (populated by app. If user not signed in, the user will have to enter their address, first name, and last name). 
School or Department ✱ ⓘ
Session ID ✱ (this is read-only and only populated by a prefilled link given to participants from instructors/facilitators of sessions)
Session Title ✱ (this is read-only and only populated by a prefilled link given to participants from instructors/facilitators of sessions)


How much did this session strengthen your school leader, classroom leader, or district leader knowledge or skills? ✱
1- Not at all 2- Somewhat 3- Significant 4- Transformative
To what extent did are you prepared to apply what you learned in your school, classroom or team? ✱
1- Not Prepared 2- Somewhat Prepared 3- Prepared4- Ready to Lead
How effective were the facilitators in supporting your growth and engagement? ✱
1- Not at All 2- Somewhat 3- Effective4- Highly Impactful
How well did the session design (structure, environment, time) support your learning? ✱
1- Not 2- Somewhat 3- Well Supported4- Fully Supported
What was the highest level of thinking you were asked to do during this session? ✱
1- Recall 2- Explain 3- Analyze4- Apply Learning
Please add any additional questions, comments here.

