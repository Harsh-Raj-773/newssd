let interactionCount = 1;

// Utility to get readable timestamp
function getTimestamp() {
  return new Date().toLocaleString();
}

// Utility to classify the clicked object
function getObjectType(element) {
  const tag = element.tagName.toLowerCase();
  if (tag === "img") return "image";
  if (tag === "select") return "drop_down";
  if (tag === "input" || tag === "textarea") return "text";
  if (tag === "button") return "button";
  if (tag === "a") return "link";
  return tag; // fallback to tag name
}

// Q1: Page view tracking
window.addEventListener("load", () => {
  const timestamp = getTimestamp();
  console.log(`Q${interactionCount++}: [${timestamp}] | Event: view | Object: page`);
});

// Q2+: Click tracking across all elements
document.addEventListener("click", (event) => {
  const target = event.target;
  const timestamp = getTimestamp();
  const objectType = getObjectType(target);

  console.log(`Q${interactionCount++}: [${timestamp}] | Event: click | Object: ${objectType}`);
});
