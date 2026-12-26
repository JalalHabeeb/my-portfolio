"use client";

import React, { useState } from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import { sendEmail } from "@/actions/senderEmail";
import SubmitBtn from "./submit-btn";
import toast from "react-hot-toast";

const Contact = () => {
  const { ref } = useSectionInView("Contact");
  // Controlled fields: React 19 resets uncontrolled fields after every form
  // action, which would wipe the message when sending fails.
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  return (
    <motion.section
      ref={ref}
      id="contact"
      className="blue-panel scroll-mt-20 sm:scroll-mt-28 rounded-[2rem] bg-page px-5 py-9 text-ink sm:rounded-[3rem] sm:px-14 sm:py-16 md:grid md:grid-cols-2 md:gap-x-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div>
        <SectionHeading>Contact Me</SectionHeading>
        <p className="leading-relaxed sm:text-lg text-muted">
          Please contact me directly at{" "}
          <a
            className="font-medium text-ink underline decoration-neon decoration-2 hover:decoration-4 underline-offset-4"
            href="mailto:jalalhabeeb@gmail.com"
          >
            jalalhabeeb@gmail.com
          </a>{" "}
          or through this form
        </p>
      </div>

      <form
        className="mt-7 flex flex-col items-start md:mt-0"
        action={async (formData) => {
          const { error } = await sendEmail(formData);
          if (error) {
            toast.error(error);
            return;
          }
          toast.success("Email sent successfully");
          setSenderEmail("");
          setMessage("");
        }}
      >
        <input
          type="email"
          name="senderEmail"
          value={senderEmail}
          onChange={(e) => setSenderEmail(e.target.value)}
          required
          maxLength={500}
          aria-label="Your email"
          className="h-14 px-4 w-full rounded-xl border-2 border-ink/25 bg-surface text-ink placeholder:text-muted transition focus:border-accent focus:outline-none"
          placeholder="Your email"
        />
        <textarea
          aria-label="Your message"
          className="my-3 h-40 sm:h-52 p-4 w-full rounded-xl border-2 border-ink/25 bg-surface text-ink placeholder:text-muted transition focus:border-accent focus:outline-none"
          placeholder="Your message"
          required
          maxLength={5000}
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <SubmitBtn />
      </form>
    </motion.section>
  );
};

export default Contact;
