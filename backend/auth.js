const users = [];

function signup(name, email, password, role, details) {
    if (users.find(user => user.email === email)) {
        return { success: false, message: 'User already exists' };
    }

    const newUser = { name, email, password, role, ...details };
    users.push(newUser);
    return { success: true, user: newUser };
}

function login(email, password) {
    const user = users.find(user => user.email === email && user.password === password);
    if (!user) {
        return { success: false, message: 'Invalid credentials' };
    }
    return { success: true, user };
}

module.exports = { signup, login };