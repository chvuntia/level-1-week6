
// / Select the HTML elements
const activityList = document.querySelector("#currency-list");
const resultStatus = document.querySelector("#currency-status");

// Display the activities
function renderTitles(items) {
  activityList.replaceChildren();

  for (const title of items) {
    const listItem = document.createElement("li");
    listItem.textContent = title;
    activityList.append(listItem);
  }

  resultStatus.textContent = items.length + " activities shown.";
}

// Render twice to check for duplicates
renderTitles(activities);
renderTitles(activities);