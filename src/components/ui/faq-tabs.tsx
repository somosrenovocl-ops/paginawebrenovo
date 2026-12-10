"use client";

// Basado en el componente FAQ con pestañas de 21st.dev, tipado y adaptado a Renovo.
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FAQEntry {
  question: string;
  answer: React.ReactNode;
}

interface FAQProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  categories: Record<string, string>;
  faqData: Record<string, FAQEntry[]>;
}

export const FAQ = ({ title = "FAQs", subtitle = "Preguntas frecuentes", categories, faqData, className, ...props }: FAQProps) => {
  const categoryKeys = Object.keys(categories);
  const [selectedCategory, setSelectedCategory] = useState(categoryKeys[0]);

  return (
    <section className={cn("relative overflow-hidden bg-background px-4 py-12 text-foreground", className)} {...props}>
      <FAQHeader title={title} subtitle={subtitle} />
      <FAQTabs categories={categories} selected={selectedCategory} setSelected={setSelectedCategory} />
      <FAQList faqData={faqData} selected={selectedCategory} />
    </section>
  );
};

const FAQHeader = ({ title, subtitle }: { title: React.ReactNode; subtitle: React.ReactNode }) => (
  <div className="relative z-10 flex flex-col items-center justify-center text-center">
    <span className="mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text font-medium text-transparent md:text-lg">
      {subtitle}
    </span>
    <h2 className="mb-8 font-display text-[40px] font-extrabold leading-[1.02] tracking-[-0.02em] lg:text-[60px]">{title}</h2>
    <span className="absolute -top-[350px] left-[50%] z-0 h-[500px] w-[600px] -translate-x-[50%] rounded-full bg-gradient-to-r from-primary/10 to-primary/5 blur-3xl" />
  </div>
);

const FAQTabs = ({
  categories,
  selected,
  setSelected,
}: {
  categories: Record<string, string>;
  selected: string;
  setSelected: (k: string) => void;
}) => (
  <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 md:gap-4">
    {Object.entries(categories).map(([key, label]) => (
      <button
        key={key}
        type="button"
        onClick={() => setSelected(key)}
        aria-pressed={selected === key}
        className={cn(
          "relative overflow-hidden whitespace-nowrap rounded-xl border px-4 py-2 text-[15px] font-semibold transition-colors duration-500 md:text-base",
          selected === key
            ? "border-primary text-background"
            : "border-border bg-transparent text-muted-foreground hover:text-foreground",
        )}
      >
        <span className="relative z-10">{label}</span>
        <AnimatePresence>
          {selected === key && (
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: "backIn" }}
              className="absolute inset-0 z-0 bg-gradient-to-r from-primary to-primary/80"
            />
          )}
        </AnimatePresence>
      </button>
    ))}
  </div>
);

const FAQList = ({ faqData, selected }: { faqData: Record<string, FAQEntry[]>; selected: string }) => (
  <div className="mx-auto mt-10 max-w-3xl md:mt-12">
    <AnimatePresence mode="wait">
      {Object.entries(faqData).map(([category, questions]) =>
        selected === category ? (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: "backIn" }}
            className="space-y-3 md:space-y-4"
          >
            {questions.map((faq) => (
              <FAQItem key={faq.question} {...faq} />
            ))}
          </motion.div>
        ) : null,
      )}
    </AnimatePresence>
  </div>
);

const FAQItem = ({ question, answer }: FAQEntry) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      animate={isOpen ? "open" : "closed"}
      className={cn("rounded-xl border transition-colors", isOpen ? "bg-muted/50" : "bg-card")}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 p-4 text-left md:p-5"
      >
        <span className={cn("text-[17px] font-medium transition-colors md:text-lg", isOpen ? "text-foreground" : "text-muted-foreground")}>
          {question}
        </span>
        <motion.span variants={{ open: { rotate: "45deg" }, closed: { rotate: "0deg" } }} transition={{ duration: 0.2 }}>
          <Plus className={cn("h-5 w-5 transition-colors", isOpen ? "text-foreground" : "text-muted-foreground")} />
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : "0px", marginBottom: isOpen ? "16px" : "0px" }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden px-4 md:px-5"
      >
        <p className="leading-relaxed text-muted-foreground">{answer}</p>
      </motion.div>
    </motion.div>
  );
};
