import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import gsap from 'gsap';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './InfinixSlider.css'; 

const slideData = [
  {
    id: 1,
    title: "Next-Gen\nPerformance",
    desc: "Ditenagai oleh arsitektur chipset terbaru untuk performa puncaknya yang tanpa batas. Gaming berat hingga multitasking terasa sangat instan.",
    img: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "120Hz Hyper\nDisplay",
    desc: "Visual super mulus dengan bezel ultra tipis. Pengalaman sinematik digenggaman tangan Anda dengan akurasi warna tingkat tinggi.",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "60W Ultra\nFast Charge",
    desc: "Mengisi daya tanpa perlu menunggu lama. Teknologi pendingin pintar menjaga perangkat tetap aman meski sedang diisi daya dengan kecepatan penuh.",
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop"
  }
];

export default function InfinixSlider() {
  const resetSlideElements = () => {
    gsap.set(".animate-title", { opacity: 0, y: 100, skewY: 7 });
    gsap.set(".animate-desc", { opacity: 0, y: 30 });
    gsap.set(".animate-img-wrap", { opacity: 0, scale: 0.8, rotate: -5 });
  };

  const runSlideAnimation = (activeSlideDOM) => {
    if (!activeSlideDOM) return;
    const title = activeSlideDOM.querySelector(".animate-title");
    const desc = activeSlideDOM.querySelector(".animate-desc");
    const imgWrap = activeSlideDOM.querySelector(".animate-img-wrap");

    const tl = gsap.timeline({
      defaults: { ease: "power4.out", duration: 0.8 }
    });

    tl.to(title, { opacity: 1, y: 0, skewY: 0, duration: 1 })
      .to(desc, { opacity: 1, y: 0 }, "-=0.7")
      .to(imgWrap, { opacity: 1, scale: 1, rotate: 0, ease: "back.out(1.2)", duration: 1.2 }, "-=0.8");
  };

  return (
    <section className="animation-section">
      <Swiper
        modules={[Pagination, Navigation]}
        loop={true}
        speed={1000}
        pagination={{ clickable: true }}
        navigation={true}
        
        onInit={(swiper) => {
          resetSlideElements();
          const initialActiveSlide = swiper.slides[swiper.activeIndex];
          runSlideAnimation(initialActiveSlide);
        }}
        onSlideChangeTransitionStart={() => {
          resetSlideElements();
        }}
        onSlideChangeTransitionEnd={(swiper) => {
          const currentActiveSlide = swiper.slides[swiper.activeIndex];
          runSlideAnimation(currentActiveSlide);
        }}
        className="mySwiper"
      >
        {slideData.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="slide-container">
              <div className="text-content">
                {}
                <h2 className="animate-title" style={{ whiteSpace: 'pre-line' }}>
                  {slide.title}
                </h2>
                <p className="animate-desc">{slide.desc}</p>
              </div>
              <div className="image-content">
                <div className="image-wrapper animate-img-wrap">
                  <img src={slide.img} className="animate-img" alt={slide.title} />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}