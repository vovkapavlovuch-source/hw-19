// 1.Напиши скрипт в якому є три радіобатони зі значенями кольрів. При обиранніна будь якого колір фону боді змінюється відповідно

const redRef = document.querySelector(`[value="red"]`);
redRef.addEventListener('click', (evt) => {
    document.body.style.backgroundColor = `red`;
});
const whiteRef = document.querySelector(`[value="white"]`);
whiteRef.addEventListener('click', (evt) => {
    document.body.style.backgroundColor = `white`;
});
const greenRef = document.querySelector(`[value="green"]`);
greenRef.addEventListener('click', (evt) => {
    document.body.style.backgroundColor = `green`;
});

// 2.Напиши скрипт який, при наборі тексту в інпут input#name-input (подія input), підставляє його поточне значення в span#name-output. якщо інпут порожній, в спані повинен відображатися рядок 'незнайомець'.

const inputRef = document.querySelector(`#name-input`);
const spanRef = document.querySelector(`#name-output`);
spanRef.textContent = `незнайомець`;

inputRef.addEventListener(`input`, (evt) => {
    spanRef.textContent = evt.target.value === '' ? `незнайомець` : evt.target.value;
});

// Напиши скрипт, який би при втраті фокуса на інпут, перевіряв його вміст на правильну кількість символів.
// Скільки символів має бути в інпут, вказується в його атрибуті data-length.
// Якщо введена відповідна кількість, то border інпут стає зеленим,   якщо неправильне - червоним.
// Для додавання стилів, використовуй CSS-класи valid і invalid.

const atrRef = document.querySelector(`#validation-input`);
atrRef.addEventListener(`blur`, (evt) => {
    const input = evt.currentTarget;
    const valueLength = evt.currentTarget.value.length;

    if (valueLength >= 6) {
        input.classList.add(`valid`);
        input.classList.remove(`invalid`)
    } else {
        input.classList.add(`invalid`)
        input.classList.remove(`valid`);
    }
});

// 3. Напиши скрипт, який реагує на зміну значення input#font-size-control (подія input) і змінює інлайн-стиль span#text оновлюючи властивість font-size. В результаті при перетягуванні повзунка змінюватиметься розмір тексту.

const textRef = document.querySelector(`#text`);
const inputSizeRef = document.querySelector(`#font-size-control`);
inputSizeRef.addEventListener(`input`, (evt) => {
    const size = evt.currentTarget.value;
    textRef.style.fontSize = `${size}px`;
});
