import { formatCurrency, getCardTone } from "../../utils/helpers";
import { motion } from "framer-motion";
import { slideUp } from "../../utils/animations";
import CountUp from "../../utils/CountUp";

const SummaryCard = ({ card }) => {
  return (
    <motion.div
      variants={slideUp}
      className={`rounded-3xl p-5 shadow-sm hover:shadow-lg transition-shadow ${getCardTone(card.tone)}`}
    >
      <p className="text-sm font-medium opacity-80">{card.title}</p>
      <h3 className="mt-3 text-2xl font-bold tracking-tight">
        ₹ <CountUp value={card.value} />
      </h3>
    </motion.div>
  );
};

export default SummaryCard;