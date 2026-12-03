// ---------- АВТОРИЗАЦИЯ ----------

const USER_KEY = 'icecream_user';
const EXISTING_USER_KEY = 'existing_icecream_user';

export const getUsers = () => {
    try {
        const raw = localStorage.getItem(USER_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
};
    
export const saveUsers = (users) => {
    localStorage.setItem(USER_KEY, JSON.stringify(users));
};
    
export const getCurrentUser = () => {
    try {
         const raw = localStorage.getItem(EXISTING_USER_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
};
    
export const saveCurrentUser = (user) => {
    if (user) {
        localStorage.setItem(EXISTING_USER_KEY, JSON.stringify(user));
    } else {
        localStorage.removeItem(EXISTING_USER_KEY);
    }
};