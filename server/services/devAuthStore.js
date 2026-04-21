import fs from 'fs/promises';
import path from 'path';
import bcryptjs from 'bcryptjs';
import { randomUUID } from 'crypto';

const dataDir = path.join(process.cwd(), 'data');
const usersFile = path.join(dataDir, 'dev-users.json');

const defaultAdminEmail = process.env.ADMIN_EMAIL || 'admin@afrovista.uk';
const defaultAdminPassword = process.env.ADMIN_PASSWORD || 'Admin123!';

const ensureStore = async () => {
  await fs.mkdir(dataDir, { recursive: true });

  try {
    await fs.access(usersFile);
  } catch {
    const adminPasswordHash = await bcryptjs.hash(defaultAdminPassword, 10);
    const initialUsers = [
      {
        id: randomUUID(),
        name: 'Admin User',
        email: defaultAdminEmail.toLowerCase(),
        passwordHash: adminPasswordHash,
        role: 'Admin',
        createdAt: new Date().toISOString(),
      },
    ];

    await fs.writeFile(usersFile, JSON.stringify(initialUsers, null, 2), 'utf8');
  }
};

const readUsers = async () => {
  await ensureStore();
  const raw = await fs.readFile(usersFile, 'utf8');
  return JSON.parse(raw);
};

const writeUsers = async (users) => {
  await fs.writeFile(usersFile, JSON.stringify(users, null, 2), 'utf8');
};

export const findUserByEmail = async (email) => {
  const users = await readUsers();
  return users.find((user) => user.email === email.toLowerCase()) || null;
};

export const findUserById = async (id) => {
  const users = await readUsers();
  return users.find((user) => user.id === id) || null;
};

export const createUser = async ({ name, email, password, role = 'User' }) => {
  const users = await readUsers();
  const normalizedEmail = email.toLowerCase();

  if (users.some((user) => user.email === normalizedEmail)) {
    return null;
  }

  const passwordHash = await bcryptjs.hash(password, 10);
  const user = {
    id: randomUUID(),
    name,
    email: normalizedEmail,
    passwordHash,
    role,
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  await writeUsers(users);

  return user;
};

export const comparePassword = async (plainPassword, passwordHash) => {
  return bcryptjs.compare(plainPassword, passwordHash);
};
