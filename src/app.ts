
// type definition of server response
interface ServerResponse {
    exists: boolean;
    type: 'file' | 'folder';
    url: string;
}

type ValidationState = 'idle' | 'valid' | 'invalid';//idle means nothing happeing yet