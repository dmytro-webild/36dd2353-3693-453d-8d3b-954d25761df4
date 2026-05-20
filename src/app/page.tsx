"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="medium"
        background="noiseDiagonalGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Portfolio",
          id: "portfolio",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="LUNAR"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "sparkles-gradient",
      }}
      title="Cinematic Vision, Lunar Scale"
      description="We transform ambitious stories into compelling visual experiences. From concept to final cut, Lunar Motion Pictures delivers production excellence across commercials, documentaries, and feature films."
      buttons={[
        {
          text: "View Our Work",
          href: "#portfolio",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DzdBUpstlFZ8fvQYyEbMhYc5m3/uploaded-1779288820169-om1rw8m4.png"
      imageAlt="Lunar Motion Pictures Logo"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Crafting visual legends in the modern era.",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/side-view-people-working-empty-screen_23-2148532588.jpg",
          alt: "Studio Team",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSix
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Development",
          description: "Story shaping, scripting, and pre-production strategy.",
          imageSrc: "http://img.b2bpic.net/free-photo/people-working-together-new-movie_23-2149066317.jpg",
          imageAlt: "Dev",
        },
        {
          title: "Production",
          description: "Full-scale filming with industry-leading technology.",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-movie-camera-lens-movie-set_1268-15950.jpg",
          imageAlt: "Prod",
        },
        {
          title: "Post-Production",
          description: "Precision editing, color grading, and sound design.",
          imageSrc: "http://img.b2bpic.net/free-photo/photographer-checking-his-camera-darkness_114579-11850.jpg",
          imageAlt: "Post",
        },
      ]}
      title="Production Capabilities"
      description="Our expertise spans the entire production lifecycle, ensuring premium quality at every stage."
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <ProductCardOne
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Noir Feature Film",
          price: "Featured",
          imageSrc: "http://img.b2bpic.net/free-photo/city-lights-foggy-night_250224-352.jpg",
        },
        {
          id: "2",
          name: "Luxury Brand Spot",
          price: "Commercial",
          imageSrc: "http://img.b2bpic.net/free-photo/trends-fashion-moderm-latest-design-style_53876-21301.jpg",
        },
        {
          id: "3",
          name: "Urban Documentary",
          price: "Doc",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-male-with-film-slate-carnival-party_23-2148412807.jpg",
        },
        {
          id: "4",
          name: "Short Indie Film",
          price: "Short",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-beautiful-make-up-eyes_23-2148282247.jpg",
        },
        {
          id: "5",
          name: "Action Sequence",
          price: "Action",
          imageSrc: "http://img.b2bpic.net/free-photo/photographer-capturing-photos-world-photography-day-war-zone-conflict-area_23-2151671634.jpg",
        },
        {
          id: "6",
          name: "Global Brand Film",
          price: "Brand",
          imageSrc: "http://img.b2bpic.net/free-photo/concept-cinema-with-film-elements_23-2150063121.jpg",
        },
      ]}
      title="Selected Projects"
      description="A curated glimpse into our cinematic legacy."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          role: "Exec Producer",
          company: "Studio A",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/photographer-exploring-abandoned-location_23-2150974389.jpg",
        },
        {
          id: "2",
          name: "Mark D.",
          role: "Creative Lead",
          company: "Agency B",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-smiley-man-indoors_23-2149734568.jpg",
        },
        {
          id: "3",
          name: "Elena K.",
          role: "Brand Manager",
          company: "Global C",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",
        },
        {
          id: "4",
          name: "David L.",
          role: "Film Director",
          company: "Indie D",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/redhead-bearded-freelance-photographer-with-tripod-backpack_613910-1572.jpg",
        },
        {
          id: "5",
          name: "Jen R.",
          role: "Talent Agent",
          company: "Elite E",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-man-sitting-armchair_23-2148130337.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "100+",
          label: "Projects",
        },
        {
          value: "98%",
          label: "Retention",
        },
        {
          value: "50+",
          label: "Awards",
        },
      ]}
      title="Client Feedback"
      description="What partners say about Lunar."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How do we start?",
          content: "Send a script or brief, and we'll schedule a discovery call.",
        },
        {
          id: "f2",
          title: "What is the turnaround?",
          content: "Varies by scope; most projects complete within 6-12 weeks.",
        },
        {
          id: "f3",
          title: "Where are you based?",
          content: "Global operations with primary teams in key film hubs.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/silhouette-woman-using-telephone_23-2148870667.jpg"
      mediaAnimation="slide-up"
      title="Production Essentials"
      description="Common questions regarding our workflow."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "rotated-rays-static",
      }}
      text="Ready to bring your vision to the moon? Let's talk."
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:hello@lunarfilms.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Lunar",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Projects",
              href: "#portfolio",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Lunar Motion Pictures."
      bottomRightText="All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
