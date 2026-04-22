import { createContext, useContext, useState } from "react";

const AppContext = createContext();

const initialUsers = [
  {
    id: 1,
    name: "Ali Khan",
    email: "ali@gmail.com",
    role: "Admin",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?u=1",
  },
  {
    id: 2,
    name: "Sara Ahmed",
    email: "sara@gmail.com",
    role: "User",
    status: "Inactive",
    avatar: "https://i.pravatar.cc/150?u=2",
  },
  {
    id: 3,
    name: "Usman Tariq",
    email: "usman@gmail.com",
    role: "User",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?u=3",
  },
];

const initialTransactions = [
  { id: 1, user: "Ali Khan", amount: 150.00, status: "Success", date: "2024-03-20" },
  { id: 2, user: "Sara Ahmed", amount: 45.50, status: "Pending", date: "2024-03-21" },
  { id: 3, user: "Usman Tariq", amount: 300.00, status: "Failed", date: "2024-03-22" },
  { id: 4, user: "Ali Khan", amount: 1200.00, status: "Success", date: "2024-03-23" },
];

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);
  const [users, setUsers] = useState(initialUsers);
  const [transactions, setTransactions] = useState(initialTransactions);

  return (
    <AppContext.Provider 
      value={{ 
        darkMode, 
        setDarkMode, 
        users, 
        setUsers, 
        transactions, 
        setTransactions 
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);