/**
 * @file app/components/TestimonialSection.tsx
 * @description Social proof and review section highlighting customer satisfaction
 * across offices, student flats, and private home managers.
 * Enhanced with staggered scroll reveal animations.
 */

"use client";

import React from "react";
import { SectionHeading } from "./SectionHeading";
import { Star, Building2, Home, GraduationCap } from "lucide-react";
import { StaggerContainer, StaggerItem } from "./MotionSection";

interface Review {
  name: string;
  role: string;
  companyOrType: string;
  avatarIcon: React.ReactNode;
  rating: number;
  comment: string;
  highlight: string;
}

const reviews: Review[] = [
  {
    name: "Dharshana Perera",
    role: "Facility Director",
    companyOrType: "Apex Corporate Center",
    avatarIcon: <Building2 className="w-5 h-5 text-sky-500" />,
    rating: 5,
    highlight: "Never once had a delay in 18 months",
    comment:
      "On Time Private Limited manages our 4-floor corporate premises. Their cleaning teams work like clockwork after hours, and any electrical faults are fixed before 8 AM next morning. Exceptional reliability.",
  },
  {
    name: "Dr. Rachel Weerasinghe",
    role: "Homeowner",
    companyOrType: "Luxury Villa Resident",
    avatarIcon: <Home className="w-5 h-5 text-sky-500" />,
    rating: 5,
    highlight: "Courteous, knowledgeable & spotless",
    comment:
      "Hired them for a complete electrical socket replacement and washing machine installation. They arrived on the exact minute, laid down floor protectors, and calibrated the machine flawlessly.",
  },
  {
    name: "Malik Fernando",
    role: "Student Housing Manager",
    companyOrType: "Campus Vista Accommodations",
    avatarIcon: <GraduationCap className="w-5 h-5 text-sky-500" />,
    rating: 5,
    highlight: "Turnaround time between student terms was incredible",
    comment:
      "Turnover between semesters is hectic. On Time completely cleaned 40+ student rooms, repaired broken plumbing, and fitted new microwaves in under 48 hours. Lifesavers!",
  },
];

export const TestimonialSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Client Endorsements"
          title="Trusted by Property"
          highlight="Owners, Managers & Residents"
          description="Read verified experiences from clients who rely on On Time Private Limited for maintenance excellence."
        />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {reviews.map((review, idx) => (
            <StaggerItem
              key={idx}
              className="bg-white rounded-2xl p-7 border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow duration-300 flex flex-col justify-between h-full"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Highlight Quote */}
                <p className="font-bold text-slate-900 text-lg leading-snug mb-3">
                  &ldquo;{review.highlight}&rdquo;
                </p>

                {/* Full Body Review */}
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {review.comment}
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0">
                  {review.avatarIcon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">
                    {review.name}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {review.role} &bull; {review.companyOrType}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
