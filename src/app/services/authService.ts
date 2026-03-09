import { storage } from '../utils/localStorage';

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

// Simulate JWT token generation
const generateToken = (userId: string): string => {
  return btoa(JSON.stringify({ userId, timestamp: Date.now() }));
};

// Simulate token verification
const verifyToken = (token: string): { userId: string } | null => {
  try {
    const decoded = JSON.parse(atob(token));
    return decoded;
  } catch {
    return null;
  }
};

export const authService = {
  // Register new user
  register: async (data: RegisterData): Promise<{ user: User; token: string }> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = storage.getUsers();
        
        // Check if user already exists
        const existingUser = users.find((u: User) => u.email === data.email);
        if (existingUser) {
          reject(new Error('User with this email already exists'));
          return;
        }

        // Create new user
        const newUser: User = {
          id: Date.now().toString(),
          email: data.email,
          password: data.password, // In real app, use bcrypt
          name: data.name,
          role: 'user',
          createdAt: new Date().toISOString(),
        };

        users.push(newUser);
        storage.setUsers(users);

        // Generate token
        const token = generateToken(newUser.id);
        storage.setToken(token);
        
        // Remove password from response
        const { password, ...userWithoutPassword } = newUser;
        storage.setCurrentUser(userWithoutPassword);

        resolve({ user: userWithoutPassword as User, token });
      }, 500);
    });
  },

  // Login user
  login: async (credentials: LoginCredentials): Promise<{ user: User; token: string }> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = storage.getUsers();
        
        // Find user
        const user = users.find(
          (u: User) => u.email === credentials.email && u.password === credentials.password
        );

        if (!user) {
          reject(new Error('Invalid email or password'));
          return;
        }

        // Generate token
        const token = generateToken(user.id);
        storage.setToken(token);

        // Remove password from response
        const { password, ...userWithoutPassword } = user;
        storage.setCurrentUser(userWithoutPassword);

        resolve({ user: userWithoutPassword as User, token });
      }, 500);
    });
  },

  // Logout user
  logout: () => {
    storage.removeToken();
    storage.removeCurrentUser();
  },

  // Get current user
  getCurrentUser: (): User | null => {
    const token = storage.getToken();
    if (!token) return null;

    const decoded = verifyToken(token);
    if (!decoded) return null;

    return storage.getCurrentUser();
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    const token = storage.getToken();
    return !!token && !!verifyToken(token);
  },

  // Check if user is admin
  isAdmin: (): boolean => {
    const user = authService.getCurrentUser();
    return user?.role === 'admin';
  },
};
