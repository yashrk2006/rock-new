import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
import { cn } from "../lib/utils";
import { useState } from "react";

export const HoverEffect = ({ items, className }) => {
    let [hoveredIndex, setHoveredIndex] = useState(null);

    return (
        <div
            className={cn(
                "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 py-10",
                className
            )}
        >
            {items.map((item, idx) => (
                <div
                    key={item?.link || idx}
                    className="relative group block p-2 h-full w-full"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                >
                    <div
                        className="absolute inset-0 h-full w-full bg-slate-100 dark:bg-slate-800/[0.8] block rounded-3xl"
                        style={{ opacity: 0 }} // Base background hidden, revealed by motion
                    />
                    <div className="relative z-20 h-full">
                        {/* This renders the passed component or default card structure */}
                        <div className="bg-white dark:bg-stone-800 p-8 rounded-2xl h-full w-full overflow-hidden border border-slate-100 dark:border-slate-700 relative z-20 group-hover:border-slate-300 dark:group-hover:border-slate-500 transition-colors duration-500">
                            <div className="relative z-50">
                                <div className="p-0">{item.icon}</div>
                                <div className="p-0">
                                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3 mt-4">{item.title}</h4>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{item.description}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Hover Effect Background */}
                    {hoveredIndex === idx && (
                        <motion.span
                            className="absolute inset-0 h-full w-full bg-slate-200 dark:bg-slate-700/[0.4] block rounded-3xl -z-10"
                            layoutId="hoverBackground"
                            initial={{ opacity: 0 }}
                            animate={{
                                opacity: 1,
                                transition: { duration: 0.15 },
                            }}
                            exit={{
                                opacity: 0,
                                transition: { duration: 0.15, delay: 0.2 },
                            }}
                        />
                    )}
                </div>
            ))}
        </div>
    );
};
