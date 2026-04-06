let startTime = Date.now();
let currentTab = "";

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);
  updateTime();
  currentTab = new URL(tab.url).hostname;
  startTime = Date.now();
});

function updateTime() {
  if (!currentTab) return;

  const timeSpent = Date.now() - startTime;

  chrome.storage.local.get([currentTab], (result) => {
    let total = result[currentTab] || 0;
    total += timeSpent;

    chrome.storage.local.set({
      [currentTab]: total
    });
  });
}