import fetch from "node-fetch";  // if using Node.js (npm install node-fetch)import fetch from "node-fetch";



const API_URL = "http://20.244.56.144/evaluation-service/logs";

// Your JWT access token
const AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJrb25raXB1ZGloc2JoYWtzYXI0MTlAZ21haWwuY29tIiwiZXhwIjoxNzU1Njc0MzQzLCJpYXQiOjE3NTU2NzM0NDMsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJmZDNlZGZmNC01YjNjLTQ0OWUtOTQ2NC04MGE4NTllMmVmNWIiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJrb25raXB1ZGkgaGFyc2hhIHNhaSBiaGFrc2FyIiwic3ViIjoiYmMwNjJhOTgtMWY2Zi00NWU0LThkMTctZmUzMTk4NzNmODAwIn0sImVtYWlsIjoia29ua2lwdWRpaHNiaGFrc2FyNDE5QGdtYWlsLmNvbSIsIm5hbWUiOiJrb25raXB1ZGkgaGFyc2hhIHNhaSBiaGFrc2FyIiwicm9sbE5vIjoiMjJhNTFhMDU5NyIsImFjY2Vzc0NvZGUiOiJXcVV4VFgiLCJjbGllbnRJRCI6ImJjMDYyYTk4LTFmNmYtNDVlNC04ZDE3LWZlMzE5ODczZjgwMCIsImNsaWVudFNlY3JldCI6Im1kdHBxUWN4Y0R0cGpZUXAifQ.FeUQUwGfvI7UujpXAGgSoNZvmFK04QXXO1Rel6MaB8I";
// Allowed values
const STACKS = ["backend", "frontend"];
const LEVELS = ["debug", "info", "warn", "error", "fatal"];
const BACKEND_PACKAGES = ["cache", "controller", "cron_job", "db", "domain", "handler", "repository", "route", "service"];
const FRONTEND_PACKAGES = ["api", "component", "hook", "page", "state", "style"];
const COMMON_PACKAGES = ["auth", "config", "middleware", "utils"];

function validateInputs(stack, level, pkg) {
    if (!STACKS.includes(stack)) throw new Error(`Invalid stack: ${stack}`);
    if (!LEVELS.includes(level)) throw new Error(`Invalid level: ${level}`);

    let validPackages = [...COMMON_PACKAGES];
    if (stack === "backend") validPackages.push(...BACKEND_PACKAGES);
    if (stack === "frontend") validPackages.push(...FRONTEND_PACKAGES);

    if (!validPackages.includes(pkg)) throw new Error(`Invalid package: ${pkg}`);
}


export async function Log(stack, level, pkg, message) {
    try {
        validateInputs(stack, level, pkg);

        const response = await fetch(API_URL, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "Authorization": `Bearer ${AUTH_TOKEN}` 
            },
            body: JSON.stringify({ stack, level, package: pkg, message })
        });

        const data = await response.json();
        console.log("Log Response:", data);

        return data;
    } catch (error) {
        console.error("Logging Failed:", error.message);
        return { error: error.message };
    }
}

// Example usage
Log("backend", "error", "handler", "received string, expected bool");
Log("backend", "fatal", "db", "Critical database connection failure.");
