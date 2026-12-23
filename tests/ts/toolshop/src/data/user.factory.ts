import { faker } from '@faker-js/faker';

export interface NewUser {
    firstName: string;
    lastName: string;
    dob: string;
    phone: string;
    email: string;
    password: string;
}

let seed: number | undefined;

function seedOnce() {
    if (seed !== undefined) return;
    seed = faker.seed(process.env.FAKER_SEED ? Number(process.env.FAKER_SEED) : undefined);
    console.log(`faker seed: ${seed}`);
}

function cleanName(name: string): string {
    return name.replace(/[^A-Za-z]/g, '').slice(0, 40);
}

export function buildUser(overrides: Partial<NewUser> = {}): NewUser {
    seedOnce();
    return {
        firstName: cleanName(faker.person.firstName()),
        lastName: cleanName(faker.person.lastName()),
        dob: faker.date.birthdate({ min: 18, max: 60, mode: 'age' }).toISOString().slice(0, 10),
        phone: faker.string.numeric(10),
        email: `auto.${Date.now()}.${faker.string.alphanumeric(5)}@example.com`.toLowerCase(),
        password: `Aa1!${faker.string.alphanumeric(8)}`,
        ...overrides,
    };
}
