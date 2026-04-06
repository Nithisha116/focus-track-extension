chrome.storage.local.get(null, (data) => {
  const container = document.getElementById("data");

  for (let site in data) {
    const time = Math.round(data[site] / 1000); // seconds

    const div = document.createElement("div");

    let type = "❌ Unproductive";
    if (site.includes("github") || site.includes("leetcode")) {
      type = "✅ Productive";
    }

    div.innerHTML = `
  <strong>${site}</strong><br>
  ⏱ ${time}s<br>
  ${type}
  <hr>
`;
    container.appendChild(div);
  }
});