import { createContext, useContext, useMemo, useState } from "react";
import { initialTransactions, monthlyData } from "../data/mockData";
import {
  calculateSummary,
  getCategories,
  getExpensePieData,
  getInsights,
  getTypes,
} from "../utils/helpers";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [role, setRole] = useState("Admin");
  const [transactions, setTransactions] = useState(initialTransactions);
  const [filters, setFilters] = useState({
    search: "",
    category: "All",
    type: "All",
  });

  const addTransaction = (transaction) => {
    const newTransaction = {
      id: Date.now(),
      ...transaction,
      amount: Number(transaction.amount),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const q = filters.search.toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q);

      const matchesCategory =
        filters.category === "All" || item.category === filters.category;

      const matchesType = filters.type === "All" || item.type === filters.type;

      return matchesSearch && matchesCategory && matchesType;
    });
  }, [transactions, filters]);

  const summaryCards = useMemo(() => calculateSummary(filteredTransactions), [filteredTransactions]);
  const categories = useMemo(() => getCategories(transactions), [transactions]);
  const types = useMemo(() => getTypes(transactions), [transactions]);
  const pieData = useMemo(() => getExpensePieData(filteredTransactions), [filteredTransactions]);
  const insights = useMemo(
    () => getInsights(filteredTransactions, monthlyData),
    [filteredTransactions]
  );

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        transactions,
        addTransaction,
        filters,
        setFilters,
        filteredTransactions,
        summaryCards,
        monthlyData,
        categories,
        types,
        pieData,
        insights,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);