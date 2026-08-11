# Acakin

Acakin is a versatile randomizer app designed to help users make quick, fair, and instant decisions from text lists or custom number ranges.

## Core Modes & Key Features
### List Randomizer

Picks one or multiple random options from a user-provided list.
- Data Input: Text area to input options (automatically separates items by line breaks or commas).
- Clear All and Edit List buttons.
- Randomization Settings:
    - Result Count: Set how many items to select at once (default: 1).
    - Prevent Duplicates (Unique Pick): Option to ensure selected items are not picked again in the same session.
- Additional Feature:
    - Shuffle All: Shuffles the order of the entire list without removing any items.

### Range Number Generator

Generates random numeric values within specified limits.
- Data Input:
    - Minimum Value (Min): Lower boundary of the number range (e.g., 1).
    - Maximum Value (Max): Upper boundary of the number range (e.g., 100).
- Randomization Settings:
    - Quantity: Set how many numbers to generate in a single tap.
    - Allow Duplicates: Toggle to enable or disable repeating numbers in the output.
    - Sort Results: Option to display generated numbers in order (Ascending/Descending) or raw random order

## Getting Started

From your terminal:

```sh
bun install
bun dev
```

This starts your app in development mode, rebuilding assets on file changes.

## Build

To build the app for production:

```sh
bun build
```
