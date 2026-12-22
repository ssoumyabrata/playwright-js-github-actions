import * as fs from 'fs';
import * as path from 'path';

const createdUsersFile = path.resolve(__dirname, '../../test-data/created-users.json');

export interface CreatedUser {
    email: string;
    password: string;
    createdAt: string;
}

export function loadCreatedUsers(): CreatedUser[] {
    if (!fs.existsSync(createdUsersFile)) return [];
    const text = fs.readFileSync(createdUsersFile, 'utf-8');
    return JSON.parse(text) as CreatedUser[];
}

export function saveCreatedUser(user: CreatedUser) {
    fs.mkdirSync(path.dirname(createdUsersFile), { recursive: true });
    const users = loadCreatedUsers();
    users.push(user);
    fs.writeFileSync(createdUsersFile, JSON.stringify(users, null, 2));
}
