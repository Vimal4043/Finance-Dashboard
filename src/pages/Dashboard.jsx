import Navbar from "../components/layout/Navbar";
import SummaryCard from "../components/dashboard/SummaryCard";
import FinanceLineChart from "../components/Charts/LineChart";
import FinancePieChart from "../components/Charts/PieChart";
import TransactionForm from "../components/Transactions/TransactionForm";
import Filters from "../components/Transactions/Filters";
import TransactionTable from "../components/Transactions/TransactionTable";
import InsightsCard from "../components/dashboard/InsightsCard";
import { useAppContext } from "../context/AppContext";
import { motion } from "framer-motion";
import { staggerContainer, fadeIn, slideUp } from "../utils/animations";

const Dashboard = () => {
    const { summaryCards, monthlyData, pieData, insights } = useAppContext();

    return (
        <motion.main
            variants={fadeIn}
            initial="hidden"
            animate="show"
            className="min-h-screen bg-slate-100">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                <div className="space-y-6">
                    <Navbar />

                    <motion.section
                        variants={staggerContainer}
                        initial="hidden"
                        animate="show"
                        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {summaryCards.map((card) => (
                            <SummaryCard key={card.id} card={card} />
                        ))}
                    </motion.section>

                    <motion.section
                        variants={slideUp}
                        initial="hidden"
                        animate="show"
                        className="grid gap-4 xl:grid-cols-3">
                        <div className="min-w-0 xl:col-span-2">
                            <FinanceLineChart data={monthlyData} />
                        </div>

                        <div className="min-w-0">
                            <FinancePieChart data={pieData} />
                        </div>
                    </motion.section>

                    <section>
                        <InsightsCard insights={insights} />
                    </section>

                    <section className="space-y-4">
                        <TransactionForm />
                        <Filters />
                        <TransactionTable />
                    </section>
                </div>
            </div>
        </motion.main>
    );
};

export default Dashboard;