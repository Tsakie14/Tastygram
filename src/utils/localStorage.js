const RECIPES_KEY = 'tastygram_recipes';
const USER_KEY = 'tastygram_user';
export function getRecipes() {
    const data = localStorage.getItem(RECIPES_KEY);
    return data ? JSON.parse(data) : [];
}
export function saveRecipes(recipes) {
    localStorage.setItem(RECIPES_KEY, JSON.stringify(recipes));
}
export function getUser() {
    const data = localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
}
export function saveUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}
export function clearUser() {
    localStorage.removeItem(USER_KEY);
}
