console.log('My first push repository/');
const change = document.getElementById('funChange');
const header = document.querySelector('h1');
change.addEventListener('click', () => {
    header.textContent = 'Developer platform to backup code!';
    header.style.backgroundColor = 'lightblue';
    header.style.color = 'white';
    header.style.fontSize = '20px';
    header.style.padding = '10px 20px';
    header.style.margin = '20px';
    header.style.textAlign = 'center';
});