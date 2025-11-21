"use client"

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Laptop, Star, Phone } from "lucide-react";

export default function CodingClassLanding() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Hero Section */}
      <section className="w-full px-6 py-20 text-center bg-gradient-to-b from-blue-100 to-white">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-4"
        >
          Coding Classes for Kids (Ages 6–8)
        </motion.h1>
        <p className="text-lg max-w-2xl mx-auto mb-6">
          Fun, beginner‑friendly coding sessions designed to build logic, creativity, and confidence.
        </p>
        <Button className="rounded-2xl px-6 py-3 text-lg">
          Contact to Enroll
        </Button>
      </section>

      {/* What Kids Learn */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-10">What Kids Learn</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="shadow-md rounded-2xl">
            <CardContent className="p-6 text-center">
              <Laptop className="mx-auto mb-4 w-10 h-10" />
              <h3 className="font-semibold text-xl mb-2">ScratchJr Basics</h3>
              <p>Kids learn how to create animations, stories, and mini‑games using block coding.</p>
            </CardContent>
          </Card>

          <Card className="shadow-md rounded-2xl">
            <CardContent className="p-6 text-center">
              <Star className="mx-auto mb-4 w-10 h-10" />
              <h3 className="font-semibold text-xl mb-2">Critical Thinking</h3>
              <p>Problem‑solving, step‑by‑step logic, and debugging skills in a fun way.</p>
            </CardContent>
          </Card>

          <Card className="shadow-md rounded-2xl">
            <CardContent className="p-6 text-center">
              <Phone className="mx-auto mb-4 w-10 h-10" />
              <h3 className="font-semibold text-xl mb-2">Digital Creativity</h3>
              <p>Kids design characters, scenes, and interactive projects they can proudly show.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-16 bg-gray-50">
        <h2 className="text-3xl font-semibold text-center mb-10">Pricing (Mississauga)</h2>
        <div className="max-w-xl mx-auto">
          <Card className="shadow-md rounded-2xl">
            <CardContent className="p-6 text-center text-lg">
              <p className="mb-3"><strong>$20–30</strong> per child per session</p>
              <p className="mb-3">Small group class (4–6 students)</p>
              <p className="mb-3">1‑hour weekly sessions</p>
              <p><strong>$120–180</strong> for full 6‑week program</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact */}
      <section className="px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold mb-6">Ready to Join?</h2>
        <p className="max-w-2xl mx-auto mb-6 text-lg">
          Message us to book a spot or ask any questions. Spaces are limited!
        </p>
        <Button className="rounded-2xl px-6 py-3 text-lg">
          Contact Now
        </Button>
      </section>
    </div>
  );
}
