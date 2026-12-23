"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

const testimonials = [
  {
    name: "Ganesh V",
    role: "Data Engineer At Shell",
    image: "assets/img/user/ganish.v-removebg-preview.png",
    companyLogo: "assets/img/client-logo/shell.png",
    quote:
      "If you want to Learn DevOps, this institute offers the best resources and support. The instructors are knowledgeable, and the real-time projects were excellent.",
  },
  {
    name: "Hasnain G",
    role: "Software Engineer At TCS",
    image: "assets/img/user/husnain-g-removebg-preview.png",
    companyLogo: "assets/img/client-logo/TCS.png",
    quote:
      "The DevOps Training here is incredibly thorough and helped me gain practical skills quickly. The teaching staff is excellent, and the real-time projects were very beneficial.",
  },
  {
    name: "Siddharth S",
    role: "Associate Data Engineer At Shell",
    image: "assets/img/user/sidharth-removebg-preview.png",
    companyLogo: "assets/img/client-logo/shell.png",
    quote:
      "GenAI is revolutionizing the IT industry. Learn Generative AI from experts with 20 years of corporate experience across all technologies.",
  },
  {
    name: "Ritik C",
    role: "Data Engineer At Shell",
    image: "assets/img/user/ritik-removebg-preview.png",
    companyLogo: "assets/img/client-logo/shell.png",
    quote:
      "If you want to Learn DevOps, this institute offers the best resources and support. The instructors are knowledgeable, and the real-time projects were excellent.",
  },
  {
    name: "Zindal H",
    role: "Software Engineer At Incedo",
    image: "assets/img/user/heena-removebg-preview.png",
    companyLogo: "assets/img/client-logo/Incedo.png",
    quote:
      "If you want to Learn DevOps, this institute offers the best resources and support. The instructors are knowledgeable, and the real-time projects were excellent.",
  },
  {
    name: "Manav A",
    role: "Associate Data Engineer At Shell",
    image: "assets/img/user/manva-removebg-preview.png",
    companyLogo: "assets/img/client-logo/shell.png",
    quote:
      "Completing the DevOps Certification program boosted my career prospects significantly. The staff is very supportive, and the real-time projects were very helpful.",
  },
  {
    name: "Emmanuel Kazi",
    role: "Senior Database Administrator",
    image: "assets/img/user/emmanuel-kazi-nobg.png",
    companyLogo: "assets/img/client-logo/bank-of-tanzania-white.png",
    quote:
      "The training program provided exceptional insights into database management and cloud infrastructure. Highly recommended for professionals looking to upgrade their skills.",
  },
];

export default function Testimonial() {
  return (
    <section id="testimonials" className="dark-section-alt">
      <div className="container" data-aos="fade-up">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: 740 }}>
          <div className="eyebrow-pill mb-3">Testimonials</div>
          <h2 className="fw-bold mb-3" style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)" }}>
            Trusted by Engineers &amp; Enterprise Teams
          </h2>
          <p style={{ color: "#A7B1C5" }}>
            Feedback from professionals applying architecture, DevOps, and GenAI
            skills in global enterprise environments.
          </p>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Scrollbar]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          scrollbar={{ draggable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1100: { slidesPerView: 3 },
          }}
          pagination={{ clickable: true }}
          className="pb-5"
        >
          {testimonials.map((t, idx) => (
            <SwiperSlide key={idx} className="h-auto">
              <div className="dark-card p-4 h-100 d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <i
                    className="bi bi-quote fs-2"
                    style={{ color: "#4385FF", opacity: 0.7 }}
                  />
                  <div className="bg-white rounded-2 px-2 py-1">
                    <img
                      src={t.companyLogo}
                      alt={t.role}
                      style={{ height: 24, width: "auto", objectFit: "contain" }}
                    />
                  </div>
                </div>

                <p
                  className="mb-4"
                  style={{ color: "#F5F7FC", fontSize: "0.94rem", lineHeight: 1.7 }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="mt-auto d-flex align-items-center gap-3 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                  <img
                    src={t.image}
                    alt={t.name}
                    className="rounded-circle"
                    style={{
                      width: 48,
                      height: 48,
                      objectFit: "cover",
                      background: "rgba(67,133,255,0.15)",
                    }}
                  />
                  <div>
                    <div className="fw-bold" style={{ color: "#F5F7FC", fontSize: "0.94rem" }}>
                      {t.name}
                    </div>
                    <div style={{ color: "#A7B1C5", fontSize: "0.8rem" }}>
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
