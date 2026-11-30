# Typing Challenge

A simple browser-based typing game built with HTML, CSS, and vanilla JavaScript. The game shows a random sentence, measures how quickly you type it, and compares each typed word with the prompt.

## Features

- Automatically generated random typing prompts
- 90-second countdown for each prompt
- Automatic prompt replacement when the countdown reaches zero
- Timed typing challenges
- Word-by-word accuracy score
- Simple Start and Done controls
- Responsive, centered layout

## Project Structure

- `app.html` - Main page structure
- `app.css` - Page and game styling
- `app.js` - Game logic, timer, prompts, and score calculation

## How to Run

1. Open `app.html` in a modern web browser.
2. Click **Start** to begin a challenge.
3. Type the displayed sentence into the text area.
4. Click **Done** to stop the timer and view the result.

The result shows the elapsed time in seconds and the number of correctly matched words out of the total word count.

## How Prompt Generation Works

Each challenge combines a randomly selected sentence template or a subject, action, and ending from separate word pools. This produces varied prompts without requiring a large fixed list.

## How Scoring Works

The typed text and the prompt are split into words. Each typed word is compared with the prompt word at the same position. Punctuation and spacing are preserved exactly, so words must match the prompt to receive a point.
