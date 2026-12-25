import * as fs from 'fs';
import * as path from 'path';
import { NewUser } from './user.factory';

const createdUsersFile = path.resolve(__dirname, '../../test-data/created-users.json');

export interface CreatedUser extends NewUser {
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

export function getUser(email?: string): CreatedUser {
    const users = loadCreatedUsers();
    const user = email ? users.find((u) => u.email === email) : users.at(-1);

    if (!user) {
        throw new Error(
            email
                ? `No saved user with email ${email}`
                : 'No saved user. Run the "register a new user" test first.',
        );
    }
    return user;
}

export function getLatestUser(): CreatedUser {
    return getUser();
}
