const AUTH_TOKEN_KEY = "_tok";
const AUTH_USERS_KEY = "_users";

const LS = {
  get: (key, fallback = null) => {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  },
  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch {}
  },
};

export function getStoredUsers() {
  return LS.get(AUTH_USERS_KEY, {});
}

export function saveUser(user) {
  const users = getStoredUsers();
  users[user.email.toLowerCase()] = user;
  LS.set(AUTH_USERS_KEY, users);
  return user;
}

export function findUser(email) {
  return getStoredUsers()[email?.toLowerCase()] || null;
}

export function hashPassword(password) {
  let hash = 5381;
  for (let i = 0; i < password.length; i += 1) {
    hash = ((hash << 5) + hash) ^ password.charCodeAt(i);
  }
  return `ls$${Math.abs(hash).toString(36)}$${password.length}`;
}

export function verifyPassword(password, hashed) {
  return hashPassword(password) === hashed;
}

export function login(email, password) {
  const user = findUser(email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return null;
  }
  const token = createToken(user.email, user.role);
  LS.set(AUTH_TOKEN_KEY, token);
  return { user: { name: user.name, email: user.email, phone: user.phone, role: user.role }, token };
}

export function logout() {
  LS.remove(AUTH_TOKEN_KEY);
}

export function currentUser() {
  const token = LS.get(AUTH_TOKEN_KEY, null);
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    if (payload.exp > Date.now()) {
      return findUser(payload.email);
    }
  } catch {
    return null;
  }
  return null;
}

function createToken(email, role) {
  const payload = btoa(JSON.stringify({ email, role, exp: Date.now() + 7 * 86400000 }));
  return `ls.${payload}.sig`;
}
