Track 4: Crises Response 

Live demo : https://crises-command.vercel.app/

# Crisis Command

## About

Crisis Command is a high-fidelity, tactical-grade frontend for emergency response coordination — designed for the "Crisis Response Command Center" problem statement (Phase 1). It reimagines what an Emergency Response SaaS platform could look like if built by a team that cared as much about *feel* as function: dense information, zero clutter, and an interface that reacts like the situation is actually live.

The platform simulates a real-time operations environment entirely on the frontend — incidents spawn, escalate, and resolve dynamically, resources shift in response to load, and the UI reacts with the urgency you'd expect from mission-critical software, not a typical admin dashboard.

Built with React and Tailwind CSS, the entire experience — from the terminal-style boot sequence to the keyboard-driven command palette — was designed to make emergency data feel immediate, readable, and actionable under pressure.

## Features

### 🖥️ Dynamic Dashboard
Real-time KPI cards with live sparklines, an incident-status donut chart, and a scrolling alert feed that reacts to new incidents as they're generated — complete with entrance animations and severity-based visual cues.

### 📋 Precision Incident Log
A data-dense incident table with sortable columns, live filtering, and a custom client-side **severity scoring engine** (affected population × time elapsed ÷ available resources). Clicking any incident opens a side panel with a full response timeline and an AI-style suggested-action card with typewriter-animated text.

### 🗺️ Geospatial Map View
A full-viewport tactical map with pulsing incident markers (color- and icon-coded by type), semi-transparent risk-zone overlays, and a dedicated **War Room Mode** that strips away all chrome for a full-screen situational display.

### 🚑 Resource Logistics
Fleet management for ambulances, fire units, medical teams, and shelters — with real-time capacity utilization bars per zone and automated reallocation suggestions when any zone approaches critical load.

### 📊 System Analytics
Trend-focused KPIs and multi-chart breakdowns (incident type distribution, response time trends, zone utilization, status over time) across 24-hour and 7-day windows.

### ⌨️ Command Palette
A `Cmd+K` / `Ctrl+K` keyboard-driven navigation overlay, inspired by tools like Raycast and Linear — for jumping between pages, toggling modes, and filtering incidents without touching the mouse.

### 🎬 Cinematic Boot Sequence
A terminal-style typewriter splash screen with CRT flicker effects and a synchronized progress bar, setting the tone before the operator ever sees the dashboard.

### 🎨 Tactical Design System
An ultra-dark visual language built on deep navy surfaces, high-contrast typography, and a strict severity-coded palette — Tactical Blue, Critical Red, and Warning Amber — used consistently across every view.

### 📱 Fully Responsive
Every view — dashboard, table, map, and analytics — adapts cleanly across desktop, tablet, and mobile, with layout patterns (stacked cards, collapsed nav, touch-friendly controls) tailored per breakpoint rather than simply scaled down.
