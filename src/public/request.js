async function sendLog(log) {
    try {
        const response = await fetch('/sys/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ log })
        });
    } catch (error) {
        return 9;
    }
}