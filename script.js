function changeBackgroundColor() {
    const paragraph = document.querySelector('#welcome-text');
    const colorButton = document.querySelector('#color-button');
    const isBlue = paragraph.style.backgroundColor === 'rgb(33, 150, 243)';

    paragraph.style.backgroundColor = isBlue
        ? 'rgb(255, 235, 59)'
        : 'rgb(33, 150, 243)';

    colorButton.style.backgroundColor = isBlue
        ? 'rgb(33, 150, 243)'
        : 'rgb(255, 235, 59)';
}


const colorButton = document.querySelector('#color-button');
colorButton.addEventListener('click', changeBackgroundColor);
