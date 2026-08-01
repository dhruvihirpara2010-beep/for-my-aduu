"use client";

import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import Confetti from "react-confetti";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-pink-100 text-center overflow-hidden">


      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6">

        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{
            repeat: Infinity,
            duration: 3,
          }}
          className="text-5xl mb-6"
        >
          ✨
        </motion.div>


        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-bold text-pink-600"
        >
          Happy Friendship Day ❤️
        </motion.h1>


        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.5,
            duration: 1,
          }}
          className="mt-6 max-w-xl text-lg text-gray-600"
        >
          A special little journey filled with memories,
          smiles and endless friendship ✨
        </motion.p>


        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 0.8,
            duration: 0.8,
          }}
          className="mt-10 rounded-3xl bg-white/40 backdrop-blur-xl shadow-2xl p-8 border border-white/50"
        >
          <p className="text-pink-500 font-medium">
            Made with lots of love 💖
          </p>
        </motion.div>


        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() =>
            document.getElementById("letter")?.scrollIntoView({
              behavior: "smooth",
            })
          }
          className="mt-10 rounded-full bg-pink-500 px-8 py-4 font-semibold text-white shadow-xl transition hover:bg-pink-600"
        >
          Begin Our Journey ✨
        </motion.button>


        <motion.p
          animate={{ y: [0, 10, 0] }}
          transition={{
            repeat: Infinity,
            duration: 1.8,
          }}
          className="mt-12 text-pink-500 text-3xl"
        >
          ↓
        </motion.p>

      </section>



      {/* Letter Section */}
      <section
        id="letter"
        className="min-h-screen flex items-center justify-center px-6"
      >

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl rounded-3xl bg-white/50 backdrop-blur-xl shadow-xl p-10 border border-white/50"
        >

          <h2 className="text-4xl font-bold text-pink-600">
            A Letter For You 💌
          </h2>


          <div className="mt-8 text-lg text-gray-700 leading-relaxed whitespace-pre-line">

            <Typewriter
              words={[
                `Dear Aditi 💖

Some friendships are not just about talking everyday...
They are about memories, laughs and moments that stay forever ✨`,

                `Thank you for being such a special part of my journey 🌸

Every smile, every conversation and every little moment matters ❤️`,

                `Happy Friendship Day Aditi 💕

Always stay happy and keep smiling ✨`
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={45}
              deleteSpeed={25}
              delaySpeed={1800}
            />

          </div>

        </motion.div>

      </section>
            {/* Friendship Timeline Section */}
      <section
        id="timeline"
        className="min-h-screen px-6 py-20 flex flex-col items-center justify-center"
      >

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-pink-600 mb-16"
        >
          Our Friendship Timeline 🌸
        </motion.h2>


        <div className="relative max-w-3xl w-full">

          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-pink-300 rounded-full"></div>


          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative mb-12 flex justify-start"
          >

            <div className="w-full md:w-1/2 bg-white/50 backdrop-blur-xl shadow-xl rounded-3xl p-6 border border-white/50">

              <h3 className="text-2xl font-bold text-pink-600">
                ✨ The Beginning
              </h3>

              <p className="mt-3 text-gray-600">
                Every beautiful friendship starts with one small moment...
              </p>

            </div>

          </motion.div>



          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative mb-12 flex justify-end"
          >

            <div className="w-full md:w-1/2 bg-white/50 backdrop-blur-xl shadow-xl rounded-3xl p-6 border border-white/50">

              <h3 className="text-2xl font-bold text-pink-600">
                💕 Beautiful Memories
              </h3>

              <p className="mt-3 text-gray-600">
                The laughs, talks and little moments that became special.
              </p>

            </div>

          </motion.div>



          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative mb-12 flex justify-start"
          >

            <div className="w-full md:w-1/2 bg-white/50 backdrop-blur-xl shadow-xl rounded-3xl p-6 border border-white/50">

              <h3 className="text-2xl font-bold text-pink-600">
                🌸 Forever Bond
              </h3>

              <p className="mt-3 text-gray-600">
                A friendship filled with memories that will always stay.
              </p>

            </div>

          </motion.div>

        </div>

      </section>




      {/* Why You Are Special Section */}
      <section
        id="special"
        className="min-h-screen px-6 py-20 flex flex-col items-center justify-center"
      >

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-pink-600 mb-16"
        >
          Why You Are Special 💖
        </motion.h2>


        <div className="grid md:grid-cols-2 gap-8 max-w-4xl w-full">


          {[
            ["🌸", "Kind Heart", "Your caring nature makes every moment special."],
            ["😂", "Unlimited Laughs", "Every conversation becomes a beautiful memory."],
            ["✨", "Positive Energy", "Your smile makes ordinary moments special."],
            ["🤍", "Forever Bond", "Some friendships are built to stay forever."]
          ].map((item, index) => (

            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white/50 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50"
            >

              <div className="text-5xl">
                {item[0]}
              </div>

              <h3 className="text-2xl font-bold text-pink-600 mt-4">
                {item[1]}
              </h3>

              <p className="mt-3 text-gray-600">
                {item[2]}
              </p>

            </motion.div>

          ))}


        </div>

      </section>




      {/* Final Surprise Section */}
      <section
        id="surprise"
        className="min-h-screen flex flex-col items-center justify-center px-6"
      >

        <Confetti
          numberOfPieces={250}
          recycle={false}
        />


        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="max-w-3xl bg-white/50 backdrop-blur-xl rounded-3xl shadow-2xl p-10 border border-white/50"
        >

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="text-6xl"
          >
            🎁
          </motion.div>


          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-pink-600">
            A Small Surprise For You 💖
          </h2>


          <p className="mt-6 text-lg text-gray-600 leading-relaxed">

            Aditi, some people enter our life and make ordinary moments
            extraordinary.

            <br /><br />

            Thank you for all the smiles, memories and beautiful moments.
            This little website is just a reminder that our friendship is special ✨

            <br /><br />

            Happy Friendship Day 🌸❤️

          </p>


          <div className="mt-8 text-5xl">
            🌸 💕 ✨
          </div>


        </motion.div>


      </section>


    </main>
  );
}