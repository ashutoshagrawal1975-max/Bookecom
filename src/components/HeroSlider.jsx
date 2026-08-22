import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const FALLBACK_SLIDES = [
  {
    subtitle: 'FEATURED COLLECTION',
    title: 'Stories for every kind of evening.',
    text: 'Browse handpicked fiction, business, romance, and more.',
    buttonText: 'Explore books',
    buttonLink: '/catalog',
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1600&q=80',
  },
  {
    subtitle: 'FRESH ARRIVALS',
    title: 'New releases land every week.',
    text: 'Be first to read the titles everyone will be talking about.',
    buttonText: 'See new arrivals',
    buttonLink: '/catalog',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1600&q=80',
  },
  {
    subtitle: 'EASY CHECKOUT',
    title: 'Cash on Delivery, always available.',
    text: 'Order today and pay when your books arrive at your door.',
    buttonText: 'Start shopping',
    buttonLink: '/catalog',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1600&q=80',
  },
];

function withImageParams(url) {
  if (!url) return url;
  if (url.includes('unsplash.com') && !url.includes('auto=format')) {
    return `${url}${url.includes('?') ? '&' : '?'}auto=format&fit=crop&w=1600&q=80`;
  }
  return url;
}

export default function HeroSlider({ banners }) {
  const slides = banners && banners.length > 0 ? banners : FALLBACK_SLIDES;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  const goTo = useCallback(
    (index) => {
      const total = slides.length;
      setActive(((index % total) + total) % total);
    },
    [slides.length]
  );

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => { setActive(0); }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1 || paused) return undefined;
    const id = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, [slides.length, paused]);

  function onTouchStart(event) {
    touchStartX.current = event.touches[0].clientX;
  }
  function onTouchEnd(event) {
    if (touchStartX.current == null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    if (delta > 50) prev();
    else if (delta < -50) next();
    touchStartX.current = null;
  }

  return (
    <section
      className="heroSlider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="heroSlideTrack" style={{ transform: `translateX(-${active * 100}%)` }}>
        {slides.map((slide, index) => (
          <div className="heroSlide" key={slide._id || slide.title || index}>
            {slide.image && (
              <img
                className="heroSlideImg"
                src={withImageParams(slide.image)}
                alt={slide.title || 'Bookecom banner'}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            )}
            <div className="heroSlideOverlay" />
            <div className="heroSlideCopy">
              {slide.subtitle && <span className="livePill">{slide.subtitle}</span>}
              <h1>{slide.title}</h1>
              {slide.text && <p>{slide.text}</p>}
              <Link className="watchCta" to={slide.buttonLink || '/catalog'}>
                {slide.buttonText || 'Shop now'}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {slides.length > 1 && (
        <>
          <button type="button" className="heroArrow heroArrowPrev" onClick={prev} aria-label="Previous slide">‹</button>
          <button type="button" className="heroArrow heroArrowNext" onClick={next} aria-label="Next slide">›</button>
          <div className="heroDots">
            {slides.map((slide, index) => (
              <button
                key={slide._id || slide.title || index}
                type="button"
                className={`heroDot${index === active ? ' active' : ''}`}
                onClick={() => goTo(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
