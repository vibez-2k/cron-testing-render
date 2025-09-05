// cron.js
console.log("Cron job started at:", new Date().toISOString());

// Example: your custom task
function runTask() {
  console.log("Hello from Render cron job!");
}

runTask();
