// Day 29 TODO: create an original three-object activity collection.
// Define findActivities(items, query) returning a NEW array.
// Trim/lowercase the query; loop, compare lowercase titles/includes, push matches.
// Keep original data unchanged; blank/whitespace query returns all in a new array.
// Define a separate safe renderActivities(items), clearing previous rows.
// Render all initially; connect form submit -> preventDefault -> value -> find -> render.
// Update polite count/no-match feedback. No completed answer is supplied.

const activities = [
  {
    title: "Explore Panda Coins and Chinese Currency",
    topic: "China",
    minutes: 10
  },
  {
    title: "Discover Currency Around the World",
    topic: "Global currencies",
    minutes: 15
  },
  {
    title: "Learn About the Japanese Yen",
    topic: "Japan",
    minutes: 12
  }
];

// Select the HTML elements
const searchForm = document.querySelector("#activity-search-form");
const searchInput = document.querySelector("#activity-search");
const activityList = document.querySelector("#activity-list");
const activityStatus = document.querySelector("#activity-status");

// Search for matching activities
function findActivities(items, query) {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = [];

  for (const activity of items) {
    if (activity.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(activity);
    }
  }

  return matches;
}

// Display the activities
function renderActivities(items) {
  activityList.replaceChildren();

  for (const activity of items) {
    const listItem = document.createElement("li");

    listItem.textContent =
      "Title: " + activity.title +
      " | Topic: " + activity.topic +
      " | Duration: " + activity.minutes + " minutes";

    activityList.append(listItem);
  }

  if (items.length === 0) {
    activityStatus.textContent =
      "No matching activities found. Try another search.";
  } else {
    activityStatus.textContent =
      items.length + (items.length === 1
        ? " activity found."
        : " activities found.");
  }
}

// Handle the search form
searchForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const query = searchInput.value;
  const results = findActivities(activities, query);

  renderActivities(results);
});

// Display all activities when the page opens
renderActivities(activities);
