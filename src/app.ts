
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