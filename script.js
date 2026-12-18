
// ============================================
// CYBER 360 - MAIN JAVASCRIPT
// ============================================

const $ = id => document.getElementById(id);

// ============================================
// 1. MODULE OPEN AND CLOSE
// ============================================

document.querySelectorAll(".open-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tool-panel").forEach(panel => {
      panel.classList.remove("active");
    });

    const panel = $(btn.dataset.panel);

    if (panel) {
      panel.classList.add("active");
      panel.scrollIntoView({ behavior: "smooth" });
    }
  });
});

document.querySelectorAll(".close-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".tool-panel")?.classList.remove("active");
  });
});

// ============================================
// 2. PASSWORD CHECKER
// ============================================

$("showPassword")?.addEventListener("click", () => {
  const input = $("passwordInput");
  if (!input) return;

  input.type = input.type === "password" ? "text" : "password";
});

$("checkPassword")?.addEventListener("click", () => {
  const input = $("passwordInput");
  const result = $("passwordResult");
  const meter = $("passwordMeter");
  const advice = $("passwordAdvice");

  if (!input || !result) return;

  const password = input.value;

  if (!password) {
    result.textContent = "Enter a sample password first.";
    return;
  }

  let score = 0;

  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const levels = [
    "Very Weak", "Weak", "Fair", "Good", "Strong", "Very Strong"
  ];

  result.textContent = "Strength: " + levels[score];

  if (meter) meter.style.width = (score / 5 * 100) + "%";

  if (advice) {
    advice.textContent = score >= 4
      ? "Good work! Use unique passwords for every account."
      : "Try a longer password with uppercase, lowercase, numbers and symbols.";
  }

  input.value = "";
});

// ============================================
// 3. PHISHING DETECTOR
// ============================================

$("checkUrl")?.addEventListener("click", () => {
  const input = $("urlInput");
  const result = $("urlResult");

  if (!input || !result) return;

  const value = input.value.trim();
  result.replaceChildren();

  if (!value) {
    result.textContent = "Enter a URL first.";
    return;
  }

  let url;

  try {
    url = new URL(value);
  } catch {
    result.textContent = "Invalid URL. Example: https://example.com";
    return;
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    result.textContent = "Unsupported URL.";
    return;
  }

  const warnings = [];

  if (url.protocol !== "https:") {
    warnings.push("Website does not use HTTPS.");
  }

  if (url.username || url.password) {
    warnings.push("URL contains embedded login details.");
  }

  if (url.hostname.startsWith("xn--")) {
    warnings.push("Domain uses internationalized encoding.");
  }

  if (url.hostname.split(".").length > 4) {
    warnings.push("Too many subdomains.");
  }

  if (/login|verify|account|gift|prize|update/i.test(url.href)) {
    warnings.push("Contains words sometimes used in phishing links.");
  }

  const heading = document.createElement("h3");

  heading.textContent = warnings.length
    ? "⚠️ Warning signs detected"
    : "✓ No obvious warning signs detected";

  result.appendChild(heading);

  warnings.forEach(warning => {
    const p = document.createElement("p");
    p.textContent = "• " + warning;
    result.appendChild(p);
  });

  const note = document.createElement("p");
  note.textContent =
    "Educational checker only. This result cannot guarantee that a website is safe.";

  result.appendChild(note);
});

// ============================================
// 4. QUIZ QUESTION BANK - 50 QUESTIONS
// ============================================

const questions = [
  ["What is cybersecurity?", ["Protecting digital systems", "Playing games", "Editing photos", "Browsing"], 0],
  ["What is phishing?", ["A game", "A trick to steal information", "An update", "A browser"], 1],
  ["Which password is strongest?", ["123456", "password", "Your name", "A long unique password"], 3],
  ["What does HTTPS provide?", ["Encryption", "Free internet", "Unlimited storage", "Guaranteed safety"], 0],
  ["What is malware?", ["A monitor", "A keyboard", "Harmful software", "A browser"], 2],
  ["What is a firewall?", ["A game", "A network security barrier", "A cable", "A screen"], 1],
  ["What is two-factor authentication?", ["Two usernames", "Two passwords", "Extra identity verification", "Two browsers"], 2],
  ["Why update software?", ["Fix security weaknesses", "Delete files", "Slow computers", "Remove accounts"], 0],
  ["What is a computer virus?", ["A browser", "Harmful software that can spread", "A monitor", "A cable"], 1],
  ["What is a data breach?", ["An update", "A restart", "A game", "Unauthorized data exposure"], 3],
  ["What is encryption?", ["Deleting files", "Converting data into protected coded form", "Sharing data", "Formatting"], 1],
  ["What is a VPN?", ["A game", "A keyboard", "A tool for an encrypted network connection", "A monitor"], 2],
  ["What is spyware?", ["Software that secretly collects information", "A browser", "A cable", "A printer"], 0],
  ["What is ransomware?", ["A game", "A website", "An update", "Malware that locks or encrypts data"], 3],
  ["What should you do with suspicious attachments?", ["Open them", "Avoid opening and report them", "Forward them", "Download again"], 1],
  ["What is social engineering?", ["Web design", "Coding", "Manipulating people into revealing information", "Gaming"], 2],
  ["What is a brute-force attack?", ["Trying many password combinations", "Updating software", "Making backups", "Editing photos"], 0],
  ["What is a password manager?", ["A game", "A browser", "A virus", "A tool for securely storing passwords"], 3],
  ["Why are backups important?", ["Increase brightness", "Recover lost information", "Remove every virus", "Improve sound"], 1],
  ["What is a Trojan horse?", ["A printer", "A secure browser", "Malware disguised as legitimate software", "A cable"], 2],
  ["What is an IP address?", ["An address identifying a device on a network", "A password", "A game", "A virus"], 0],
  ["What does a browser do?", ["Repairs hardware", "Creates electricity", "Stores paper", "Displays websites"], 3],
  ["What is a botnet?", ["A printer", "A network of compromised devices", "A password", "A monitor"], 1],
  ["What is multi-factor authentication?", ["Several browsers", "Several emails", "Using multiple identity checks", "Changing wallpaper"], 2],
  ["What is a security patch?", ["A software fix for a weakness", "A sticker", "A cable", "An advertisement"], 0],
  ["What is an insider threat?", ["A battery issue", "A screen problem", "A keyboard problem", "A risk from someone with authorized access"], 3],
  ["What is antivirus software?", ["A design tool", "Software that detects malware", "A browser", "A game"], 1],
  ["What is a zero-day vulnerability?", ["A repaired computer", "A password", "A weakness without an available fix when discovered", "A monitor"], 2],
  ["What is a secure backup practice?", ["Keep copies in a separate secure location", "Share publicly", "Use one device only", "Never check backups"], 0],
  ["What is identity theft?", ["Changing a username", "Installing an app", "Creating a folder", "Using someone's personal information without permission"], 3],
  ["What is a DDoS attack?", ["A password update", "Overwhelming a service with traffic from many sources", "A shutdown button", "A backup"], 1],
  ["Why review app permissions?", ["Change wallpaper", "Make apps run forever", "Limit unnecessary access", "Remove browsers"], 2],
  ["What is a digital footprint?", ["Computer size", "Keyboard mark", "A cable", "Information trail left online"], 3],
  ["What is authentication?", ["Verifying a user's identity", "Deleting an app", "Changing a monitor", "Creating a folder"], 0],
  ["What is authorization?", ["Creating a password", "Determining what a user can access", "Installing antivirus", "Connecting a keyboard"], 1],
  ["What is a vulnerability?", ["A game", "A browser", "A weakness that could be exploited", "A password"], 2],
  ["What is a security audit?", ["A restart", "A video", "An email", "A review of security controls"], 3],
  ["What is public-key cryptography?", ["Using related public and private keys", "One password", "Deleting files", "Sharing secrets"], 0],
  ["What should you do with an unexpected login alert?", ["Ignore every alert", "Check through the official app or website", "Send your password", "Click every link"], 1],
  ["What is a secure password practice?", ["Reuse passwords", "Use your birthday", "Use a different password for every account", "Share passwords"], 2],
  ["What does least privilege mean?", ["Give everyone admin access", "Disable all accounts", "Share every file", "Give only the access needed"], 3],
  ["What is a honeypot?", ["A decoy system used to observe suspicious activity", "A password manager", "An inbox", "A keyboard"], 0],
  ["What is patch management?", ["Deleting photos", "Organizing software updates", "Changing colours", "Creating accounts"], 1],
  ["What is a secure Wi-Fi practice?", ["Use any unknown hotspot", "Share router passwords", "Use strong router security", "Disable security"], 2],
  ["What is SQL injection?", ["A monitor", "A backup", "A secure login", "Manipulating database queries through unsafe input"], 3],
  ["What is a security incident?", ["An event affecting system or information security", "A wallpaper", "A keyboard", "A theme"], 0],
  ["What is the safest way to visit a bank website?", ["Click random links", "Use its official app or verified address", "Trust every advert", "Share login details"], 1],
  ["What does confidentiality mean?", ["Information is public", "Information cannot change", "Only authorized people can access information", "Information is deleted"], 2],
  ["What does integrity mean?", ["Keeping information secret only", "Making websites faster", "Removing backups", "Keeping information accurate and unaltered"], 3],
  ["What does availability mean?", ["Systems are accessible when needed", "All information is public", "Passwords never expire", "Files cannot be backed up"], 0]
];

// ============================================
// 5. QUIZ ENGINE - 35 RANDOM QUESTIONS
// ============================================

let quizSet = [];
let current = 0;
let score = 0;
let answered = false;

function startQuiz() {
  const questionText = $("questionText");
  const options = $("answerOptions");

  if (!questionText || !options) {
    console.error("Quiz HTML elements missing. Check the IDs.");
    return;
  }

  quizSet = [...questions];

  // Shuffle question bank
  for (let i = quizSet.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [quizSet[i], quizSet[j]] = [quizSet[j], quizSet[i]];
  }

  quizSet = quizSet.slice(0, 35);

  current = 0;
  score = 0;
  answered = false;

  $("startQuiz").hidden = true;
  $("restartQuiz").hidden = true;
  $("nextQuestion").hidden = true;

  showQuestion();
}

function showQuestion() {
  answered = false;

  const q = quizSet[current];
  $("questionText").textContent = q[0];
  $("answerOptions").replaceChildren();
  $("quizFeedback").textContent = "";

  q[1].forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.className = "answer-option";
    btn.textContent = answer;

    btn.addEventListener("click", () => chooseAnswer(index));

    $("answerOptions").appendChild(btn);
  });

  $("questionCount").textContent =
    `Question ${current + 1} / 35`;

  $("scoreCount").textContent = `Score: ${score}`;

  $("quizMeter").style.width = (current / 35 * 100) + "%";
}

function chooseAnswer(index) {
  if (answered) return;

  answered = true;

  const q = quizSet[current];

  document.querySelectorAll("#answerOptions button").forEach((btn, i) => {
    btn.disabled = true;

    if (i === q[2]) btn.classList.add("correct");
    if (i === index && index !== q[2]) btn.classList.add("wrong");
  });

  if (index === q[2]) {
    score++;
    $("quizFeedback").textContent = "✓ Correct answer!";
  } else {
    $("quizFeedback").textContent =
      "✗ Incorrect. Correct answer: " + q[1][q[2]];
  }

  $("scoreCount").textContent = `Score: ${score}`;

  $("nextQuestion").hidden = false;

  $("nextQuestion").textContent =
    current === 34 ? "VIEW RESULTS" : "NEXT QUESTION →";
}

function nextQuestion() {
  if (!answered) return;

  current++;

  if (current >= 35) {
    finishQuiz();
  } else {
    showQuestion();
  }
}

function finishQuiz() {
  $("questionCount").textContent = "Quiz completed!";

  $("questionText").textContent = "🎉 CYBER QUIZ COMPLETE!";

  $("answerOptions").replaceChildren();

  const percent = Math.round(score / 35 * 100);

  $("quizFeedback").textContent =
    `Your score: ${score}/35 (${percent}%). ` +
    (percent >= 80
      ? "Excellent cybersecurity knowledge!"
      : percent >= 50
      ? "Good effort! Keep learning!"
      : "Keep practising!");

  $("quizMeter").style.width = "100%";
  $("nextQuestion").hidden = true;
  $("restartQuiz").hidden = false;
  $("restartQuiz").textContent = "PLAY NEW QUIZ";
}

$("startQuiz")?.addEventListener("click", startQuiz);
$("nextQuestion")?.addEventListener("click", nextQuestion);
$("restartQuiz")?.addEventListener("click", startQuiz);

// ============================================
// 6. SAFETY TIPS - 15 TIPS
// ============================================

const safetyTips = [
  ["🔐 Strong Passwords", "Use long and unique passwords."],
  ["🛡️ Two-Factor Authentication", "Enable an extra identity check."],
  ["🎣 Avoid Phishing", "Be careful with suspicious links."],
  ["🔄 Update Software", "Install security updates."],
  ["📶 Public Wi-Fi", "Avoid sensitive activities on unknown networks."],
  ["🔒 Privacy Settings", "Control who can see your information."],
  ["📎 Attachments", "Avoid unexpected email attachments."],
  ["💾 Backups", "Keep important files backed up."],
  ["📱 App Permissions", "Allow only necessary permissions."],
  ["🌐 Website Addresses", "Check website spelling carefully."],
  ["🚨 Report Problems", "Report suspicious activity to a trusted adult."],
  ["👣 Digital Footprint", "Think before sharing online."],
  ["📲 Device Lock", "Protect devices with a screen lock."],
  ["🔍 Trusted Downloads", "Download apps from official stores."],
  ["🤝 Stay Informed", "Learn about new online scams."]
];

const tipsList = $("tipsList");

if (tipsList) {
  tipsList.replaceChildren();

  safetyTips.forEach((tip, i) => {
    const article = document.createElement("article");
    article.className = "tip";

    const title = document.createElement("h3");
    title.textContent = `${i + 1}. ${tip[0]}`;

    const description = document.createElement("p");
    description.textContent = tip[1];

    article.append(title, description);
    tipsList.appendChild(article);
  });
}

// ============================================
// 7. CYBER 360 READY
// ============================================

console.log("CYBER 360 READY!");
console.log("50 questions loaded.");
console.log("35 random questions per quiz.");
console.log("15 safety tips loaded.");

