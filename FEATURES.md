# Roomie — Complete Feature Documentation

> **Roomie: Shared Living Minus the Drama**
> A mobile-first web application designed to make shared living easier, fairer, and less stressful. Every feature in this app addresses a real pain point that roommates face — from forgotten chores to awkward money conversations to needing a safe space to vent.

---

## Table of Contents

1. [App-Wide Features](#1-app-wide-features)
2. [Dashboard (Home)](#2-dashboard-home)
3. [Expenses & Bill Splitting](#3-expenses--bill-splitting)
4. [Chore Management](#4-chore-management)
5. [House Calendar & Events](#5-house-calendar--events)
6. [Guest Notifications](#6-guest-notifications)
7. [Roommate Finder](#7-roommate-finder)
8. [Group Chat](#8-group-chat)
9. [Wellness Assistant](#9-wellness-assistant)
10. [Roommate Management](#10-roommate-management)
11. [Profile](#11-profile)

---

## 1. App-Wide Features

### Navigation
The app has a fixed bottom navigation bar always visible at the bottom of the screen. It contains six tabs:

- **Home** — returns to the main dashboard
- **Bills** — opens the expenses and bill-splitting page
- **Chores** — opens the chore management page
- **Events** — opens the house calendar
- **Find** — opens the roommate finder
- **Chat** — opens the group chat

The active tab is highlighted in purple so you always know where you are. Every tab is one tap away from anywhere in the app.

### Header Bar
At the top of every screen is a purple header bar showing the Roomie branding ("Shared Living Minus the Drama"). The header also contains:

- A **back arrow** on every page except the home dashboard, which takes you straight back to the home screen
- A **profile icon** (top right) that opens your personal profile page
- A **Wellness Chat shortcut icon** that appears on the home page for quick access to the wellness assistant

### Floating Wellness Assistant Button
On every page of the app (except the dedicated Wellness Chat page, where it would be redundant), a small floating button sits in the bottom-right corner of the screen, just above the navigation bar. It reads "Wellness" with a chat icon and uses a purple-to-pink gradient to stand out without being intrusive.

- Tapping the button opens a **mini chat panel** that slides up from the button
- The mini panel is a compact, fully functional chat window — you can type messages and receive responses immediately without leaving whatever page you're on
- The bot understands keywords like "stress," "conflict," "chores," "money," "boundaries," and replies with relevant, empathetic advice
- A typing indicator (three animated dots) appears while the bot is "thinking"
- At the bottom of the mini panel is an **"Open Full Wellness Chat →"** link that takes you to the complete Wellness Chat experience if you need a longer conversation
- Closing the mini panel returns you to exactly where you were with no disruption

---

## 2. Dashboard (Home)

The Dashboard is the first thing you see when you open Roomie. It gives you a full picture of your day at a glance — what you owe, what chores are due, who has guests coming, and how you're doing overall.

### Personalized Greeting
The page opens with a warm, personal greeting: "Hey Alex! 👋" followed by a reminder that this is "what's on your plate today." It sets a friendly, low-pressure tone rather than a corporate task-list feel.

### Chore Streak Card
A bold gradient card (orange-to-pink) shows your current **chore streak** — the number of consecutive days you've kept up with your assigned chores. This is gamification in action: seeing "7 days" in large text with a flame icon is genuinely motivating. The card also displays an encouraging message ("Keep it going! 🎉") to reinforce the positive habit.

### Guest Notices Card
A card showing how many guest visit notices have been posted in the last 24 hours. It shows the count as a badge and previews the first two notices directly on the card (e.g., "Sarah is having Emma on Apr 22 at 7 PM"). Tapping the card takes you to the full Guest Notifications page. If there are no recent notices, it says so clearly so you know the space is all yours.

### Wellness Chat Quick Access
A full-width gradient card (purple-to-pink) that links directly to the Wellness Chat page. It explains what the feature does ("Talk to our AI assistant about roommate issues, stress, or boundaries") so first-time users understand its purpose without needing to explore.

### My Tasks Today
This section lists everything you personally need to take care of today — a combined view of both chores assigned to you and bills due soon, so you never have to check two separate pages just to know your obligations.

Each task card shows:
- A colour-coded tag indicating whether it is a **Chore** (blue) or a **Bill** (green)
- The task title
- The due date or amount (for bills)

**Completing a task:**
Tap the green checkmark button to mark a task as done. The task disappears from the list immediately. A green banner appears at the top of the task list confirming what was completed, with an **Undo** button. You have 5 seconds to tap Undo if it was a mistake. After 5 seconds the task is permanently cleared from today's view.

**Snoozing a task:**
If you see a task but you're not ready to deal with it yet, tap the snooze button (a bell-off icon). The task gets snoozed for **2 hours** and its card turns yellow with a countdown showing how long it has been snoozed (e.g., "Snoozed for 1h 45m"). While snoozed, the complete and snooze buttons are replaced by a single yellow **Unsnooze** button. Tap it any time to bring the task back to active status.

**All caught up state:**
If all your tasks are done, the section shows a cheerful empty state with a large green checkmark and the message "All caught up! No tasks for today."

### Gentle Reminder
At the bottom of the dashboard is a soft blue info box that tells you how many tasks are still pending (not counting snoozed ones). It uses the word "gentle reminder" deliberately — the app is designed to inform, not nag.

---

## 3. Expenses & Bill Splitting

The Expenses page is where your household manages shared costs. It eliminates the awkwardness of "did you pay yet?" by making every bill, every split, and every payment completely visible to everyone.

### Total Owed Summary Card
At the top of the page is a deep purple gradient card showing the exact dollar amount you currently owe across all unpaid expenses. Below the amount is a line-by-line breakdown of every bill contributing to that total, so you know exactly where the number comes from. This number updates in real time as you mark things paid.

### Adding a New Expense
Tap the **Add Expense** button (full-width, purple) to open an expense creation form. The form collects:

- **Expense name** — what the bill is for (e.g., "Groceries," "Netflix," "Electricity")
- **Amount** — the total cost with a dollar-sign prefix
- **Due date** — picked from a date picker
- **Split options** — by default, the bill is split equally among all current roommates. The form shows how many people are splitting it. You can uncheck "Split Equally" to enter **custom amounts** per person.

**Custom splitting:**
When you turn off equal splitting, a field appears for each roommate showing their name and a dollar-amount input. As you enter amounts, a running total is shown at the bottom so you can see if the numbers add up to the total. If they don't match, a small orange warning tells you ("Amounts don't match the total") so you can correct it before saving.

There is also an **Upload Receipt** placeholder button for future receipt attachment.

### The Expense List
Below the add form is a list of all expenses, both paid and unpaid. Each card shows:

- The expense name and its "Fully Paid" or "Pending" status badge
- The total amount and due date
- Your personal share (highlighted clearly)
- Whether it uses an equal or custom split
- For each roommate in the split, a pill showing their name with a checkmark (if they've paid) or a clock icon (if they haven't yet)

Paid expenses have a green background tint. Unpaid expenses are white.

### Marking as Paid
At the bottom of each unpaid expense card is a "Mark as Paid" button. Tapping it opens a **confirmation modal** that shows exactly what you're about to confirm (your share amount and the expense name) and explains you can undo afterward.

Once you confirm, the button changes to a green **"Undo Payment"** button. You can tap this at any time to reverse the payment — there is no time limit. This protects against accidental taps.

When every person in a split has paid, the expense's status badge changes to "Fully Paid" and the whole card goes green.

---

## 4. Chore Management

The Chores page brings complete transparency and fairness to household tasks. No more "I thought it was your turn" — every chore has a clear owner, a rotation schedule, and a paper trail.

### Your Chores Section
The top section shows only the chores currently assigned to you. A purple badge shows the count of incomplete chores so you know at a glance how many you have. Each chore card (highlighted with a purple border to distinguish it as yours) shows:

- The chore name
- The location (e.g., "Kitchen," "Bathroom")
- A colour-coded rotation schedule badge:
  - **Green** = Weekly
  - **Blue** = Biweekly
  - **Purple** = Monthly
- A row of coloured avatar circles showing every roommate in the rotation pool for that chore, with the current assignee's avatar outlined to make them easy to spot
- The name of the next person in the rotation ("Next: Sarah")

**Completing a chore:**
Tap the checkbox-style button on the right of a chore card. A confirmation modal appears asking "Mark as Done?" and reassures you that you can still undo this afterward. Once confirmed, a brief spinning animation plays, then the chore card updates to show the chore name with a strikethrough and the button changes to a green **"Undo"** button. You can tap Undo at any time — even hours later — to reverse the completion if it was marked by mistake.

**Editing a chore:**
A blue pencil icon appears on every chore card. Tapping it transforms the card into an inline edit form, pre-filled with all the current values. You can change the name, location, which roommates are in the rotation pool, who the chore is currently assigned to, and the rotation schedule. The Save button stays disabled until the name and location fields are filled in. Tap Cancel to discard all changes.

### Other Roommates' Chores
Below your own chores is a section showing all chores assigned to other roommates, displayed at a slightly reduced opacity so they're visually secondary. Each card shows who the chore is assigned to, who's next, and the rotation schedule. These cards also have an edit button so any roommate can update chore details if needed.

Completed chores in this section show a green "✓ Completed by [name]" label.

### Adding a New Chore
A purple **"+ Add Chore"** button in the page header opens a creation form. The form includes:

- **Chore name** (required)
- **Location** (required, e.g., "Kitchen," "Shared bathroom")
- **Rotation pool** — a row of pill-shaped toggle buttons, one per roommate. Tap to select or deselect who participates in the rotation. At least one person must be selected. Selected members are highlighted in purple.
- **Starts with** — a dropdown to pick which roommate does the chore first
- **Rotation schedule** — three visual buttons for Weekly, Biweekly, or Monthly. The selected one is colour-highlighted (green, blue, or purple)

The Create button is disabled until the required fields are filled. Once created, the chore immediately appears in the appropriate section.

### How Rotation Works
When a chore is completed, the system automatically knows who's next based on the rotation pool order. For example, if You → Sarah → Mike is the pool, and it's currently Your turn, completing the chore means Sarah is now flagged as the next assignee. This cycles indefinitely so no one is ever skipped or double-assigned.

### Info Box
At the bottom of the page is a blue info card explaining how the rotation system works, for new users who might be unfamiliar.

---

## 5. House Calendar & Events

The House Calendar gives the whole household visibility into upcoming events — guest visits, quiet hours, and maintenance appointments — so no one is caught off guard.

### Calendar View
An interactive monthly calendar grid is displayed at the top of the page. It shows the current month by default with navigation arrows to go forward or backward through months. Days with events have small coloured dots beneath the date number:

- **Blue dot** = Guest event
- **Purple dot** = Quiet hours
- **Orange dot** = Maintenance

Today's date is highlighted with a purple border. Tapping any day filters the event list below to show only events on that date. Tapping it again (or tapping "Show All") clears the filter and shows all upcoming events.

### Quick Action Buttons
Three large square buttons sit below the calendar grid for the three event types:

- **Request Guest** (blue) — for when you want to invite people over
- **Quiet Hours** (purple) — for marking times when you need silence (e.g., exam night, early morning shift)
- **Maintenance** (orange) — for logging landlord visits or repairs

Tapping any of these opens the event creation form pre-set to that type.

### Adding an Event
The creation form collects:

- **Title** — with contextual placeholders depending on type (e.g., "e.g., Friends visiting" for a guest request)
- **Date** and **Time**
- **Description** (optional) for any extra context

Guest requests include a blue info banner explaining that the request will be visible to all roommates.

### Event Cards (Read-Only)
Each event is displayed as a card with a colour-coded border and icon matching its type. The card shows:
- The event title
- Who added it
- The formatted date ("Today," "Tomorrow," or a short date like "Apr 5") and time
- The optional description

**For guest events specifically**, the card also shows a status badge (Approved, Declined, or Pending with a fraction like "1/2 approved") and a read-only list of roommate responses, showing who approved, who declined, and any comments they left. These are informational — the decision-making happens outside the app.

---

## 6. Guest Notifications

The Guest Notifications page is separate from the calendar and serves a different purpose: informal, no-approval-needed notices that a roommate is having someone over. The philosophy here is transparency without gatekeeping — everyone has equal right to have guests, and this page just keeps everyone in the loop.

### Posting a Notice
Tap **"Post Guest Visit"** to open a form. You fill in:

- **Posted By** — select which roommate is posting (dropdown of all current roommates)
- **Guest Name** — who is coming
- **Date** and **Time** (both required)
- **Expected Duration** — a dropdown with options: 1 hour, 2 hours, 3 hours, Half day, All day, Overnight

Tap "Notify Roommates" to post. The form closes and the notice immediately appears at the top of the Recent Notices list.

### Informational Banner
A permanent amber banner near the top of the page reiterates the "Informational Only" policy: "Guest notices are for awareness only — no approval needed." This reinforces the app's philosophy of courtesy over control.

### Recent Notices List
All posted notices appear as cards in reverse chronological order (newest first). Each card shows:

- A purple avatar icon
- Which roommate posted it and who the guest is (e.g., "Sarah is having Emma")
- The date and time
- The duration
- A relative timestamp showing how long ago the notice was posted (e.g., "3h ago," "Just now")

### Dashboard Integration
The Guest Notifications page is connected to the Dashboard. If any notices have been posted in the last 24 hours, the Dashboard shows a count badge on the Guest Notices card and previews the first two notices inline, so you can see them without even navigating away from home.

---

## 7. Roommate Finder

The Roommate Finder is a discovery feature for people who need to find a new roommate — or replace one who's leaving. It presents potential matches with enough information to make an informed decision about reaching out.

### Search Bar
At the top of the page is a search bar. As you type, the list of profiles filters in real time to show only people who match your query. The search works across:

- **Name** (e.g., type "Emma" to find Emma)
- **Location** (e.g., type "Downtown")
- **Occupation** (e.g., type "engineer")
- **Interests** (e.g., type "yoga" or "hiking")
- **Budget** (e.g., type "$600")

Matching interest tags on profile cards are highlighted in a darker purple so you can immediately see why a result appeared. A small **✕** button appears inside the search bar while you're typing so you can clear it in one tap.

### Saved Profiles Toggle
A large button lets you switch between seeing all profiles and seeing only the ones you've saved. The button changes colour and label depending on the state:

- When showing all: purple button with the count of saved profiles
- When showing saved: pink button with "Show All Profiles"
- When no profiles are saved: grey button

### Profile Cards
Each potential roommate is shown on a detailed profile card containing:

- **Name and age**
- **Occupation**
- **A compatibility percentage** (shown as a green badge, e.g., "95% Match")
- **A short bio** written in first person
- **Location, monthly budget, and available move-in date** with labelled icons
- **Interest tags** — a row of purple pill labels for hobbies and lifestyle interests
- **Lifestyle indicators** — three horizontal progress bars rated out of 10:
  - Cleanliness level
  - Quiet Lifestyle level (inverted from noise level so higher is quieter)
  - Socializing level

### Saving a Profile
Each profile card has a heart-shaped **Save** button. Tapping it saves the profile (the button turns solid pink and reads "Saved"). Tapping again unsaves it. Saved profiles are preserved until you remove them.

### Messaging a Profile
Each profile card has a **Message** button. Tapping it opens a modal with the person's name in the header and a large text area for composing an introduction. The Send button stays disabled until you've typed something.

After tapping Send, the message modal closes and a **"Message Sent!"** confirmation modal appears with a large green checkmark icon and the text "Your message was sent successfully. They'll get back to you soon." Tap Done to dismiss it and return to browsing.

### Empty States
- If your search returns no results, the empty state says "No profiles match your search" with a suggestion to try a different keyword.
- If you're viewing saved profiles and have none, it says "No saved profiles yet" and explains how to save one.

---

## 8. Group Chat

The Group Chat is the household's shared messaging space — a real-time conversation thread for all roommates to communicate about anything from grocery runs to landlord visits.

### Member Bar
At the top of the chat page is a row showing every current roommate with their colour-coded avatar and name below it. This gives you an at-a-glance view of who's in the conversation. The avatars match the colours used throughout the app:

- **You** — purple
- **Sarah** — pink
- **Mike** — blue
- Any additional roommates — indigo

### Message Thread
Messages appear as chat bubbles in a familiar messenger layout:

- **Your messages** appear on the right in solid purple bubbles
- **Other roommates' messages** appear on the left in white bubbles with a subtle border and the sender's name above them
- Each message shows a timestamp below the bubble (e.g., "Just now," "5m ago," "3h ago")

The chat is pre-seeded with a sample conversation to make the page feel immediately alive rather than empty.

### Sending Messages
Type in the text input at the bottom and either tap the purple send button or press Enter. Your message instantly appears in the thread as a purple bubble with a "Just now" timestamp. The chat auto-scrolls to show your latest message every time you or someone else sends one.

The send button is disabled and grey when the input is empty, preventing accidental blank message sends.

---

## 9. Wellness Assistant

The Wellness Assistant is a thoughtful, empathetic feature that acknowledges that shared living isn't always easy. It gives every user a private, judgement-free space to talk about stress, conflict, and challenges — and get practical advice in return.

### Full-Page Chat
The dedicated Wellness Chat page (/wellness) provides a full-screen chat experience. It opens with a welcoming message from the bot and a set of **suggestion buttons** — quick-tap prompts that start a conversation without you needing to type anything:

- "I'm stressed about a roommate situation"
- "Need tips for conflict resolution"
- "How to set boundaries?"
- "Feeling overwhelmed with responsibilities"

### Bot Responses
The bot understands a wide range of topics and gives tailored, genuinely helpful responses with practical steps:

- **Stress or feeling overwhelmed** — breathing tips, self-care reminders, suggestions to use the calendar for "me time"
- **Conflict or arguments** — a five-step framework using "I feel" statements, timing advice, and how to focus on behaviour not personality
- **Boundaries** — specific examples, how to phrase boundary-setting conversations, and how the Calendar feature can reinforce boundaries
- **Chores and cleaning** — validation that this is a common issue, and how the Chores feature prevents disputes
- **Bills and money** — reminders about transparency, due-date reminders, and how to have the money conversation without it being awkward
- **Gratitude or thanks** — warm, affirming responses that celebrate the user for seeking help
- **Everything else** — a general response with five universal tips for harmonious shared living

### Typing Indicator
After you send a message, the bot shows a small animated "typing" indicator (three bouncing dots) for about a second before the reply appears. This tiny detail makes the conversation feel more natural and less robotic.

### Auto-Scroll
The chat automatically scrolls to the bottom every time a new message appears — yours or the bot's — so you never lose your place in the conversation.

### Suggestion Buttons After Responses
Some bot responses include follow-up suggestion buttons that continue the conversation naturally. Tapping one is the same as typing that message yourself.

### Professional Help Disclaimer
The page includes a gentle note at the bottom reminding users that the Wellness Assistant is a supportive tool, not a replacement for professional mental health care.

### Floating Mini Version
As described in the App-Wide Features section, a condensed version of the Wellness Assistant is available from any page via the floating button in the bottom-right corner. The mini version supports the same keyword-matched responses and has a link to the full page for longer conversations.

---

## 10. Roommate Management

The Roommate Management page (accessible from the Profile page) is where the household roster is maintained. Changes here affect the entire app — expense splits, chore rotation pools, and group chat membership all update automatically.

### Current Roommates List
All current roommates are shown as cards with their name, email (if provided), and a remove button. The "You" entry always appears first and cannot be removed — you can only remove other people.

### Adding a Roommate
A form at the top of the page takes a **name** (required) and an optional **email address**. Tap "Add Roommate" to instantly add them to the household. They appear immediately in the list and their name becomes available in:

- The chore rotation pool selector
- The expense split dropdown
- The group chat member bar
- The "Posted By" dropdown in Guest Notifications

### Removing a Roommate
Each non-"You" roommate has a red **Remove** button. Tapping it opens a confirmation modal asking "Remove [Name] from the household?" with a Cancel and Confirm option. Once confirmed, the roommate is removed from the list and their name disappears from all other pages.

---

## 11. Profile

The Profile page is your personal space within the app. It shows your living preferences and lets you update them — useful if you're also browsing the Roommate Finder and want your profile to reflect who you are as a potential roommate.

### Quick Links
Near the top of the profile page are two shortcut buttons:

- **Manage Roommates** — goes directly to the Roommate Management page
- **Guest Notifications** — goes directly to the Guest Notifications page

These save you from navigating through the bottom tab bar for common actions.

### Profile Card
Your profile is presented on a card with a purple-to-pink gradient banner across the top and a circular avatar below it. The card contains:

- **Your name and age**
- **Occupation**
- **A personal bio**
- **Location, monthly budget, and move-in status** with icons
- **Interests** — displayed as purple pill tags
- **Lifestyle Preferences** — three colour-coded progress bars (same format as in the Roommate Finder):
  - Cleanliness (purple bar)
  - Quiet Lifestyle (blue bar)
  - Socializing (green bar)

### Editing Your Profile
Tap the purple **Edit** button in the top-right corner to switch the card into edit mode. Every field becomes editable:

- Name, age, and occupation appear as text inputs
- Bio becomes a resizable textarea
- Location, budget, and move-in date become text inputs
- Interests are edited as a comma-separated list (the tags regenerate when you save)
- Each lifestyle preference becomes a draggable range slider — slide right to increase, left to decrease

While in edit mode, the Edit button is replaced by **Save** (green) and **Cancel** (grey). Tapping Save applies all changes and returns the card to view mode. Tapping Cancel discards all changes.

---

## Design Philosophy

Throughout the app, every design choice reinforces three core values:

**Fairness** — Chore rotations, expense splitting, and the read-only guest request system all ensure no one person has disproportionate power or burden in the household.

**Transparency** — Payment status, chore completion, and roommate responses are all visible to everyone. There are no hidden states.

**Low Pressure** — Snooze functionality, undo buttons everywhere, gentle reminder language, and the Wellness Assistant all recognise that people are human. The app supports without nagging.
