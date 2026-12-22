import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

function required(name: string): string {
    const value = process.env[name];
    if (!value) throw new Error('Missing env variables: ${name}. Check tests/ts/toolshop/.env');
    return value;
}

export const env = {
    baseUrl: required('BASE_URL'),
    apiUrl: required('API_URL'),
    testPassword: required('TEST_PASSWORD'),
};
