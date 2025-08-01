let tabSwitchTimestamps = [];

// Listen for tab switching
chrome.tabs.onActivated.addListener(() => {
  const now = Date.now();
  tabSwitchTimestamps.push(now);

  // Keep only last 10
  if (tabSwitchTimestamps.length > 10) tabSwitchTimestamps.shift();

  // Count recent switches
  const recent = tabSwitchTimestamps.filter(ts => ts > now - 30000);

  if (recent.length >= 5) {
    chrome.notifications.create("nudgeBreakPrompt", {
      type: "basic",
      iconUrl: "DistractedIcon.png",
      title: "Feeling jumpy?",
      message: "If you're getting antsy, maybe take a break in 10 minutes?",
      priority: 1,
      buttons: [
        { title: "Set break timer" }
      ]
    });
  }
});

// Listen for notification button click
chrome.notifications.onButtonClicked.addListener((notifId, btnIdx) => {
  if (notifId === "nudgeBreakPrompt" && btnIdx === 0) {
    const breakTime = Date.now() + 10 * 60 * 1000; // 10 minutes from now
    chrome.storage.local.set({ breakTime });
    chrome.alarms.create("breakReminder", { when: breakTime });
    console.log("Break timer set for 10 minutes.");
  }
});

// When break time is up
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "breakReminder") {
    chrome.notifications.create("breakTime!", {
      type: "basic",
      iconUrl: "DistractedIcon.png",
      title: "Break Time!",
      message: "Step away and rest for a few minutes. You've earned it!",
      priority: 2
    });
    chrome.storage.local.remove("breakTime");
  }
});

// Optional: Tab overload check every 15s
setInterval(() => {
  chrome.tabs.query({}, tabs => {
    console.log("Number of tabs open:", tabs.length);
    if (tabs.length > 8) {
      chrome.notifications.create({
        type: "basic",
        iconUrl: "DistractedIcon.png",
        title: "Too many tabs?",
        message: "Consider closing some tabs to stay focused.",
        priority: 0
      });
    }
  });
}, 15000);
