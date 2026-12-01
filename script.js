function changeBackgroundColor() {
    const paragraph = document.querySelector('#welcome-text');
    paragraph.style.backgroundColor = 'rgb(33, 150, 243)';
}

const colorButton = document.querySelector('#color-button');
colorButton.addEventListener('click', changeBackgroundColor);
