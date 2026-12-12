# 🗓️ Reminder Calendar

A colorful calendar that reminds you **before** every due date. It is a separate website from PhysicsLab and shares no code with it.

**Live:** https://evangadallah-ctrl.github.io/Evan/reminder-calendar/

## New in version 2
- **＋ New category:** add your own categories such as 🎓 Exams, with any name, emoji and color. Quick picks are included (Exam, Study session, Sports, Music, Club, Reading, Chores, Travel and more). Each category can have its own default reminders; for example, Exam reminds you 1 week, 3 days, 1 day and 1 hour before.
- **Category bar:** the category buttons at the top of the calendar work as one-tap filters. You can edit, reorder and delete categories; deleting one moves its items to "Other" and never deletes them.
- **Saving you can trust:** every change is saved in two places in your browser (localStorage + IndexedDB), with one automatic snapshot per day and an extra snapshot before every delete or import. A "✓ Saved" indicator shows it worked. If one saved copy is ever wiped or damaged, the app restores your data from the other automatically. It also asks the browser for permanent storage.
- **Checklists and study plans** inside any item, with progress shown on the calendar
- **⏳ Countdown** to your next big deadline (exams, tests and high-priority items)
- **⚡ Quick add:** type something like "Math exam Friday 9am" and it is added straight away

## Features
- **Views:** Month, Week, Day and Agenda, plus a mini calendar, a Today button and keyboard shortcuts
- **Reminders:** as many as you like per item (at due time, 5 min, 15 min, 30 min, 1 h, 2 h, 1 day, 2 days, 3 days, 1 week, or a custom time such as "3 days before")
- **Notifications:** system notifications with a sound and **Snooze 10 min** / **Done** buttons. Missed reminders appear when you reopen the site, and no reminder fires twice.
- **10 categories with colors:** Homework, Test/Quiz, Project, Class, Work, Personal, Health, Birthday, Bills and Other
- **Item details:** priority, all-day or timed, start and end time, location, notes with clickable links
- **Repeats:** daily, weekdays, weekly, every 2 weeks, monthly or yearly, optionally until a date. You can skip a single date.
- **Tracking:** mark done (with confetti 🎉), an Overdue section, stats, a "Coming up" list and a count of overdue items in the browser tab
- **Editing:** search, category filters, drag and drop to move items in Month view, undo after delete
- **Export to your calendar app (.ics)** with all reminders built in, plus Google Calendar links
- **Backup:** export and import a backup (.json), and delete completed items
- **Display:** light, dark or automatic theme, week start day, 12- or 24-hour time
- Works offline and can be installed as an app (PWA)

## Important: how notifications work
Browsers only deliver these notifications while the site is open: in a tab, or installed as an app and running. To be reminded when the site is closed, use **📅 Export to my calendar app**. Your phone's or computer's calendar will then show each reminder at the right time.

All data is stored privately in your browser on your device. Use **Download backup** to move it to another device.
