export function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch (_) {
    return false;
  }
}

export function generateShortCode(length = 6) {
  return Math.random().toString(36).substring(2, 2 + length);
}

export function logEvent(level, pkg, message) {
  fetch("http://20.244.56.144/evaluation-service/logs", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer YOUR_TOKEN_HERE" // Replace with actual token
    },
    body: JSON.stringify({
      stack: "backend",
      level,
      package: pkg,
      message
    })
  });
}
