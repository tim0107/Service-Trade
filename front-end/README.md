What each folder does?

features/ - one folder per features , feature mean a whole area of the app, with its page , its form and API
shared/ - code that more than one features use

AUTH
auth/ everything about account and logging

- api , the only place that talk to backend
- component - for component
- hooks : shared hooks logic for auth pages, if 2 page does the samething , we put it here instead of code twice
- routes : render the actual page, one file = one page = one URL
- schema : rule for every auth form

app.tsx - router
