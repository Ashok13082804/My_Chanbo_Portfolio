#!/bin/bash
# Move to the folder where this script is located
cd -- "$(dirname "$0")"

# Start the Vite development server in the background
npm run dev &

# Save the process ID of the server
SERVER_PID=$!

# Wait 1.5 seconds for the server to spin up
sleep 1.5

# Open the local port in your default web browser
open http://localhost:5173

# Keep the terminal window open and allow stopping with Ctrl+C
echo "============================================="
echo "⚡ Chandhini's Portfolio is running locally!"
echo "👉 The browser window has been opened automatically."
echo "👉 Press Ctrl+C in this Terminal to close the server."
echo "============================================="

# Wait for background process to keep script alive
wait $SERVER_PID
