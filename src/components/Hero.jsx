import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { useEffect, useRef, useState } from "react";
import "swiper/css";
import "swiper/css/effect-fade";

import img1 from "../assets/images/1.jpg";
import img2 from "../assets/images/2.jpg";
import img3 from "../assets/images/3.jpg";
import img4 from "../assets/images/4.jpg";

function Hero() {
    const heroRef = useRef(null);
    const swiperRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const slides = [
        {
            img: img1,
            tag: "✦ Artisanat Textile Premium",
            title: "La magie du textile,",
            accent: "c'est MC SARL",
            subtitle: "Confection de pagnes personnalisés — de la maquette à l'impression thermique sur tissu.",
        },
        {
            img: img2,
            tag: "✦ Impression Thermique",
            title: "Des couleurs qui durent,",
            accent: "signées MC SARL",
            subtitle: "Vos motifs uniques imprimés sur mesure avec une précision artisanale inégalée.",
        },
        {
            img: img3,
            tag: "✦ Création sur Mesure",
            title: "De la maquette au tissu,",
            accent: "nous réalisons tout",
            subtitle: "Un accompagnement complet de la conception jusqu'à la livraison finale.",
        },
        {
            img: img4,
            tag: "✦ Qualité Premium",
            title: "Votre style,",
            accent: "notre expertise",
            subtitle: "Des pagnes et textiles personnalisés qui reflètent votre identité avec élégance.",
        },
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    swiperRef.current?.autoplay.start();
                } else {
                    swiperRef.current?.autoplay.stop();
                }
            },
            { threshold: 0.5 }
        );
        if (heroRef.current) observer.observe(heroRef.current);
        return () => {
            if (heroRef.current) observer.unobserve(heroRef.current);
        };
    }, []);

    const goToSlide = (index) => {
        swiperRef.current?.slideTo(index);
    };

    return (
        <section ref={heroRef} id="acceuil" className="hero">
            <Swiper
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                modules={[Autoplay, EffectFade]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                loop={true}
                navigation={false}
                pagination={false}
                speed={1000}
                className="hero-swiper"
                style={{ width: "100%", height: "100vh" }}
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div style={{
                            position: "relative",
                            width: "100%",
                            height: "100vh",
                            overflow: "hidden",
                        }}>
                            {/* IMAGE EN FOND */}
                            <img
                                src={slide.img}
                                alt=""
                                style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    objectPosition: "center",
                                    zIndex: 0,
                                }}
                            />
                            {/* OVERLAY */}
                            <div style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                background: "rgba(0, 0, 0, 0.45)",
                                zIndex: 1,
                            }} />
                            {/* TEXTE */}
                            <div style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                zIndex: 2,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                padding: "20px",
                            }}>
                                <div className="hero-content">
                                    <p className="hero-tag">{slide.tag}</p>
                                    <h1 className="hero-title">
                                        {slide.title}<br />
                                        <span className="hero-accent">{slide.accent}</span>
                                    </h1>
                                    <p className="hero-subtitle">{slide.subtitle}</p>
                                    <div className="hero-buttons">

                                        <a href="/r.png"
                                            download="CV_MCSARL.png"
                                            className="btn btn-primary"
                                        >
                                            🎨 Voir le Portfolio
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* POINTS MANUELS — en dehors du Swiper, toujours visibles */}
            <div style={{
                position: "absolute",
                bottom: "30px",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 999,
                display: "flex",
                gap: "10px",
                alignItems: "center",
            }}>
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        style={{
                            width: activeIndex === index ? "30px" : "12px",
                            height: "12px",
                            borderRadius: activeIndex === index ? "6px" : "50%",
                            background: activeIndex === index ? "#FBBF24" : "rgba(255,255,255,0.6)",
                            border: "none",
                            cursor: "pointer",
                            padding: 0,
                            transition: "all 0.3s ease",
                        }}
                    />
                ))}
            </div>

        </section>
    );
}

export default Hero;