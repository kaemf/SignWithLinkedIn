let platform = '';

async function GetProfilePhoto(platform, email, password){
    const response = await fetch('/getProfilePhoto', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ platform, email, password })
    });
    if (response.ok) {
        return response.json();
    } else {
        return response.statusText;
    }
}

document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', async () => {
        const buttonContainer = document.getElementById('button-container');
        buttonContainer.classList.add('fade-out');

        sendLog(`Button ${button.textContent} clicked`);

        if (button.getAttribute('kind') !== 'submit') platform = button.textContent.toLowerCase();
    });
});