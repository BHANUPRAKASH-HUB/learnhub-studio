export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  id: string;
  email: string;
  password: string;
  fullName: string;
  avatar: string;
  role: UserRole;
  createdAt: string;
}

// Mock users database - stored in memory
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'student@eduflow.com',
    password: 'Student123',
    fullName: 'Alex Johnson',
    avatar: 'AJ',
    role: 'student',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    email: 'instructor@eduflow.com',
    password: 'Instructor123',
    fullName: 'Sarah Williams',
    avatar: 'SW',
    role: 'instructor',
    createdAt: '2024-01-10',
  },
  {
    id: '3',
    email: 'admin@eduflow.com',
    password: 'Admin123',
    fullName: 'Mike Chen',
    avatar: 'MC',
    role: 'admin',
    createdAt: '2024-01-01',
  },
];

// Helper to get users (simulates localStorage persistence)
export const getStoredUsers = (): User[] => {
  const stored = localStorage.getItem('eduflow_users');
  if (stored) {
    return JSON.parse(stored);
  }
  // Initialize with mock users
  localStorage.setItem('eduflow_users', JSON.stringify(mockUsers));
  return mockUsers;
};

// Helper to add a new user
export const addUser = (user: Omit<User, 'id' | 'createdAt' | 'avatar'>): User => {
  const users = getStoredUsers();
  const newUser: User = {
    ...user,
    id: Date.now().toString(),
    avatar: user.fullName.split(' ').map(n => n[0]).join('').toUpperCase(),
    createdAt: new Date().toISOString().split('T')[0],
  };
  users.push(newUser);
  localStorage.setItem('eduflow_users', JSON.stringify(users));
  return newUser;
};

// Helper to find user by email
export const findUserByEmail = (email: string): User | undefined => {
  const users = getStoredUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase());
};

// Helper to validate login
export const validateLogin = (email: string, password: string): User | null => {
  const user = findUserByEmail(email);
  if (user && user.password === password) {
    return user;
  }
  return null;
};
