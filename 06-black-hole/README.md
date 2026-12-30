# #6 Black hole → A module that pulls in everything

A black hole has so much mass that its gravity pulls in everything around it. The more it pulls in, the bigger it gets, and the stronger it pulls. After a point, the **event horizon**, nothing can get out.

Big modules grow the same way. This is what happens when entropy (see [#3](../03-entropy)) is left alone for long enough. A `helpers.js` file starts small. Then someone adds "just one more" function, because everybody already imports it. The file grows, more code depends on it, and soon you cannot use any part of it without pulling in all of it.

## The example

```
before/
  helpers.js        ← date formatting, database and email in one file
  app.js            ← needs only formatDate
after/
  helpers/
    format-date.js
    database.js
    email.js
  app.js            ← imports only format-date.js
```

`formatDate` is light: it takes a date and returns a string. The database and email parts are heavy: they do work as soon as the file is loaded (here they only print a message, to make it visible).

In Node, when you import a file, **the whole file runs**, not only the function you asked for.

## Run it

```bash
node before/app.js
node after/app.js
```

Output:

```
Connecting to DB...
Loading email templates...
30/12/2026
```

```
30/12/2026
```

(The date will be today's date.)

`before/app.js` wanted one small function, but it also connected to the database and loaded the email templates. In a real project that means slower start, more memory, and code that fails for reasons that have nothing to do with you: if the database is down, your date formatting breaks too.

`after/app.js` takes only what it needs.

## How to stay out of the black hole

- Group code by **what it does**, not by "things that did not fit anywhere else"
- One file, one job: `format-date.js`, `database.js`, `email.js`
- If a file name is `helpers`, `utils` or `common`, check it from time to time: it is the most likely place for a black hole to form

It is much easier to split a module before it crosses the event horizon.