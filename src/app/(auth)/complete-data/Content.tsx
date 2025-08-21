"use client";

import { useState } from "react";
import Form from "./Form";
import RadioData from "./RadioData";
import { motion } from "framer-motion";

const Content = () => {
  const [status, setStatus] = useState<boolean>();
  return (
    <div className="mt-8">
      {status ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            ease:"easeInOut"
          }}
        >
          <RadioData />
        </motion.div>
      ) : (
        <Form setState={setStatus} />
      )}
    </div>
  );
};

export default Content;
