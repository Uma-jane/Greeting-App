/**
 * Greeting app logic: input, button, and greeting display.
 */

/**
 * @param {Object} options
 * @param {string} options.nameInputId
 * @param {string} options.greetButtonId
 * @param {string} options.greetingOutputId
 * @param {() => void} [options.onGreet]
 */
export function initGreetingApp({ nameInputId, greetButtonId, greetingOutputId, onGreet }) {
  const nameInput = document.getElementById(nameInputId);
  const greetBtn = document.getElementById(greetButtonId);
  const greetingOutput = document.getElementById(greetingOutputId);

  if (!nameInput || !greetBtn || !greetingOutput) return;

  greetBtn.addEventListener('click', () => {
    const name = (nameInput.value || '').trim();
    const displayName = name || 'there';
    greetingOutput.textContent = `Hello, ${displayName}!`;
    greetingOutput.classList.add('visible');
    onGreet?.();
  });
}
