function analyzeTicket(message) {
  const msg = message.toLowerCase();
  let urgency = false;

if (
  msg.includes("urgent") ||
  msg.includes("asap") ||
  msg.includes("immediately") ||
  msg.includes("down")
) {
  urgency = true;
}

  let category = "Other";
  let priority = "P3";
  let keywords = [];

  if (msg.includes("payment") || msg.includes("refund")) {
    category = "Billing";
  } else if (msg.includes("error") || msg.includes("bug") || msg.includes("down")) {
    category = "Technical";
  } else if (msg.includes("login") || msg.includes("account")) {
    category = "Account";
  } else if (msg.includes("feature")) {
    category = "Feature Request";
  }

  if (msg.includes("urgent") || msg.includes("asap") || msg.includes("immediately")) {
    priority = "P0";
  } else if (msg.includes("not working") || msg.includes("failed")) {
    priority = "P1";
  } else if (msg.includes("slow")) {
    priority = "P2";
  }

  // Custom Rule
  if (msg.includes("refund")) {
    priority = "P0";
  }

  keywords = message.split(" ").filter(word => word.length > 4);

  const confidence = Math.min(1, keywords.length / 10);

 return { category, priority, keywords, confidence, urgency };
}

module.exports = analyzeTicket;