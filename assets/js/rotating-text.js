const textContainer = document.querySelector('.rotating-text-container');
const textElements = textContainer.querySelectorAll('p');
const radius = 100; // Radius of the circle
const angleStep = 360 / textElements.length; // Angle between each text element

textElements.forEach((element, i) => {
  const angle = angleStep * i;
  // Position text elements in a circle
  // We use translateX(radius) to move it out from the center,
  // and then rotate the whole element.
  element.style.transform = `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`;
  element.style.position = 'absolute';
  element.style.left = '50%';
  element.style.top = '50%';
  element.style.transformOrigin = '0 0'; // Set transform origin to the center of the element
});
