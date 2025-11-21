import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [allUsers, setAllUsers] = useState([]);

  // Загрузка данных при инициализации
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedUsers = localStorage.getItem('allUsers');
    
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setIsAuthenticated(true);
    }
    
    if (savedUsers) {
      setAllUsers(JSON.parse(savedUsers));
    } else {
      // Инициализация начальными пользователями
      const initialUsers = [
        {
          id: 1,
          email: 'admin@example.com',
          firstName: 'Admin',
          lastName: 'User',
          role: 'admin',
          studentId: 'ADMIN-001',
          faculty: 'Администрация',
          course: '-',
          group: '-',
          status: 'active',
          registrationDate: '2024-01-01'
        },
        {
          id: 2,
          email: 'user@example.com',
          firstName: 'Regular',
          lastName: 'User',
          role: 'user',
          studentId: 'STU-2023-001',
          faculty: 'Прикладная математика и информатика',
          course: '3 курс',
          group: '4.205-1',
          status: 'active',
          registrationDate: '2024-01-15'
        }
      ];
      setAllUsers(initialUsers);
      localStorage.setItem('allUsers', JSON.stringify(initialUsers));
    }
  }, []);

  const login = (userData) => {
    const userWithRole = {
      ...userData,
      role: userData.email === 'admin@example.com' ? 'admin' : 'user',
      status: 'active',
      registrationDate: new Date().toISOString().split('T')[0]
    };
    
    setUser(userWithRole);
    setIsAuthenticated(true);
    
    // Добавляем пользователя в общий список если его нет
    setAllUsers(prev => {
      const userExists = prev.find(u => u.email === userData.email);
      if (!userExists) {
        const newUsers = [...prev, userWithRole];
        localStorage.setItem('allUsers', JSON.stringify(newUsers));
        return newUsers;
      }
      return prev;
    });
    
    localStorage.setItem('user', JSON.stringify(userWithRole));
  };

  const register = (userData) => {
    const newUser = {
      ...userData,
      id: Date.now(),
      role: 'user',
      status: 'active',
      registrationDate: new Date().toISOString().split('T')[0]
    };
    
    setUser(newUser);
    setIsAuthenticated(true);
    
    // Добавляем нового пользователя в общий список
    const updatedUsers = [...allUsers, newUser];
    setAllUsers(updatedUsers);
    localStorage.setItem('allUsers', JSON.stringify(updatedUsers));
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
  };

  // НОВАЯ ФУНКЦИЯ: Обновление данных пользователя
  const updateUser = (updatedUserData) => {
    setUser(updatedUserData);
    localStorage.setItem('user', JSON.stringify(updatedUserData));

    // Также обновляем в общем списке пользователей
    setAllUsers(prev => {
      const updated = prev.map(user => 
        user.id === updatedUserData.id ? updatedUserData : user
      );
      localStorage.setItem('allUsers', JSON.stringify(updated));
      return updated;
    });
  };

  const updateUserStatus = (userId, status) => {
    setAllUsers(prev => {
      const updated = prev.map(user => 
        user.id === userId ? { ...user, status } : user
      );
      localStorage.setItem('allUsers', JSON.stringify(updated));
      return updated;
    });
  };

  const deleteUser = (userId) => {
    setAllUsers(prev => {
      const updated = prev.filter(user => user.id !== userId);
      localStorage.setItem('allUsers', JSON.stringify(updated));
      return updated;
    });
  };

  const value = {
    user,
    isAuthenticated,
    allUsers,
    login,
    register,
    logout,
    updateUser, // ДОБАВЛЕНО
    updateUserStatus,
    deleteUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};