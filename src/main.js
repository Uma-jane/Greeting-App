import { initGreetingApp } from './greeting.js';
import { initAnimations } from './animations.js';

document.addEventListener('DOMContentLoaded', () => {
  const animationContainer = document.getElementById('animation-container');
  const animations = initAnimations(animationContainer);

  initGreetingApp({
    nameInputId: 'name-input',
    greetButtonId: 'greet-btn',
    greetingOutputId: 'greeting-output',
    onGreet: () => {
      animations.playRandom();
    },
  });
});
