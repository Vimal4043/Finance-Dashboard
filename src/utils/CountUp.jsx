import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

const CountUp = ({ value }) => {
    const motionValue = useMotionValue(0);
    const rounded = useTransform(motionValue, (latest) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(Math.floor(latest))
    );

    useEffect(() => {
        const controls = animate(motionValue, value, {
            duration: 1,
            ease: "easeOut",
        });

        return controls.stop;
    }, [value]);

    return <motion.span>{rounded}</motion.span>;
};

export default CountUp;