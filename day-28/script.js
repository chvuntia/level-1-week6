// Day 28 TODO: create three fictional { title, topic, minutes } objects.
// TODO: select the result list and count/status elements.
// TODO: define renderActivities(items), clearing rows before the loop.
// TODO: create safe DOM rows with all three properties and an accurate count.
// TODO: render initial data; test empty and repeat cases; restore initial data.
// No completed answer is supplied.

const activities = [
  {
    title: "Explore the Chinese Yuan",
    topic: "China",
    minutes: 10
  },
  {
    title: "Discover the Japanese Yen",
    topic: "Japan",
    minutes: 15
  },
  {
    title: "Learn About the British Pound",
    topic: "United Kingdom",
    minutes: 12
  }
];

// Select the list and status elements
const activityList = document.querySelector("#activity-list");
const activityStatus = document.querySelector("#activity-status");

// Create the render function
function renderActivities(items) {
  // Clear previous rows
  activityList.replaceChildren();

  // Create a row for each activity
  for (const activity of items) {
    const listItem = document.createElement("li");

    listItem.textContent =
      "Title: " + activity.title +
      " | Topic: " + activity.topic +
      " | Duration: " + activity.minutes + " minutes";

    activityList.append(listItem);
  }

  // Update the count
  activityStatus.textContent = items.length + " activities shown.";
}

// Display the original activities
renderActivities(activities);
