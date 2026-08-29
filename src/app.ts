
// type definition of server response
interface ServerResponse {
    exists: boolean;
    type: 'file' | 'folder';
    url: string;
}

type ValidationState = 'idle' | 'valid' | 'invalid';//idle means nothing happeing yet

const urlInput = document.getElementById('urlInput') as HTMLInputElement;
const message = document.getElementById('message') as HTMLParagraphElement;
const checkButton = document.getElementById('checkButton') as HTMLButtonElement;

function isValidUrl(url: string): boolean {
    try {
        const parsed = new URL(url);//using here the built in typescript url object
        // I'll just check http/https
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
        // If it's not a valid URL, it throws an error
        return false;
    }
    //we could have checked more: existing host name, valid port, checking for invalid characters
    //but i will keep it simple for this task
}

// This stores the timer
// I set it to null at first because there's no timer running
let timer: number | null = null;



function handleInput() {
    const url = urlInput.value;

    // This is what prevents multiple requests! timer still has time
    if (timer !== null) {
        clearTimeout(timer);//built in method
        timer = null;
    }

    //  input empty, just show a message
    if (url.length === 0) {
        message.textContent = 'Enter a URL to check';
        return;
    }

    // Check if URL format is valid (synchronous check)
    if (!isValidUrl(url)) {
        message.textContent = '⚠️ Invalid URL format...';
        message.className = 'error';
        return;
    }

    //work in progress...
    // the is when the timer has finished and a new request can be sent to server, waits 300ms before checking
    timer = window.setTimeout(() => {
        checkURL();
        timer = null;
    }, 300);

}

function mockServerCheck(url: string): Promise<ServerResponse> {
    return new Promise((resolve) => {
        // Just wait a bit, then return a random result
        setTimeout(() => {
            // 50/50 chance it exists
            const exists = Math.random() > 0.5;


            const type = url.endsWith('/') ? 'folder' : 'file';

            resolve({ exists, type, url: url});
        }, 500); //simulatign network latency making the server feel real instead of instant
    });
}


async function checkURL() {
    const url = urlInput.value.trim();

    // Show loading
    message.textContent = '⏳ Checking...';

    // Wait for mock server
    const result = await mockServerCheck(url);
    if (result.exists) {
        message.textContent = `${result.type} found at ${result.url}`;
    }

    // Show result
    if (result.exists) {
        message.textContent = `${result.type} found!`;
    } else {
        message.textContent = ' Not found';
    }
}


urlInput.addEventListener('input', handleInput);

checkButton.addEventListener('click', () => {
    if (timer) {
        clearTimeout(timer);
        timer = null;
    }
    checkURL();
});

message.textContent = 'Enter a URL to check';
message.className = '';
