function trackUserActivity() {

  document.addEventListener('DOMContentLoaded', () => {
    console.log(`%cQ1: Page View Captured`, 'color: green; font-weight: bold;');
    console.log(`URL: ${window.location.href}`);
    console.log('--------------------');
  });

  document.addEventListener('click', (event) => {
    const targetElement = event.target;

    console.log(`%cQ2-Q5: Click Event Captured`, 'color: blue; font-weight: bold;');

    console.log(`HTML Tag: ${targetElement.tagName}`);

    const elementId = targetElement.id;
    const elementClasses = targetElement.className;

    console.log(`ID: ${elementId ? elementId : 'No ID'}`);
    console.log(`Classes: ${elementClasses ? elementClasses : 'No Classes'}`);

    console.log('--------------------');
  });

}

trackUserActivity();