<p align="center"><img src="logo.png" alt="Dalia Alotibi" width="380"></p>

# 🗓️ TimeWeaver | حائك الجداول

A reusable timetable generator for training centers. Enter courses, trainers and sessions per week, plus rooms, time slots and working days. A **constraint-aware solver** then builds the week:

- ✅ No trainer is booked twice in the same slot
- ✅ No room is double-booked
- ✅ Each course is spread over **different days**, and the busiest days are balanced
- ⚠️ Any session that cannot fit is reported clearly instead of being silently dropped

**▶ Open the tool:** https://dalyasg.github.io/timeweaver/

![Preview](preview.jpg)

## Features
- Color-coded trainers and a printable layout (A4 / PDF)
- CSV export (UTF-8 with BOM, so Arabic opens correctly in Excel)
- Arabic ⇄ English interface
- A single file with no setup, so it works offline

## How the solver works
Courses with the most sessions are placed first (most-constrained first). For each session the solver tries days not yet used by that course, least-loaded days first, then the first free slot and room.

---
Built by **Dalia Alotibi**, who manages real diploma training schedules and wanted a faster first draft.
