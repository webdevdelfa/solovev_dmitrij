function openMessage() {
    const message = document.getElementById('message');
    message.classList.add('show');

    const button = document.querySelector('button');
    button.style.display = 'none';
}

function showSmile() {
    const smile = document.querySelector('.smile');
    smile.classList.add('show');
}