"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="mediumSizeLargeTitles"
        background="circleGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Reviews",
          id: "#reviews",
        },
        {
          name: "Gallery",
          id: "#gallery",
        },
        {
          name: "Visit Us",
          id: "#visit-us",
        },
      ]}
      brandName="KoffiHuys"
    />
  </div>

  <div id="home" data-section="home">
      <HeroOverlayTestimonial
      title="Where Great Coffee Meets Great Moments"
      description="Experience handcrafted coffee, delicious light meals, and a peaceful atmosphere in the heart of Heatherlands, George."
      testimonials={[
        {
          name: "Regina F.",
          handle: "@ReginaF",
          testimonial: "Lovely little café inside the Eden Medi Spa. The coffee and snacks are delicious.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-stylish-pretty-young-woman-look-professional-cross-hands-chest-smiling-confident-camera-wear-glasses-standing-near-reception-office-hall-discuss-business_197531-22165.jpg?_wi=1",
          imageAlt: "Regina F. avatar",
        },
        {
          name: "Conrad S.",
          handle: "@ConradS",
          testimonial: "Great little quiet spot for anyone after a delicious cappuccino.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-businessman-conference-room-thinking-about-future_482257-25787.jpg?_wi=1",
          imageAlt: "Conrad S. avatar",
        },
        {
          name: "Emily R.",
          handle: "@EmilyR",
          testimonial: "KoffiHuys is my favorite spot for a quick coffee break. The ambiance is so relaxing!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/candid-portrait-young-professional-woman-cross-arms-chest-smiling-confident-standing-white-wall_176420-34095.jpg",
          imageAlt: "Candid portrait of young professional woman",
        },
        {
          name: "David L.",
          handle: "@DavidL",
          testimonial: "Consistently excellent coffee and the staff are always so welcoming. Highly recommend!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-successful-entrepreneur_1098-3855.jpg",
          imageAlt: "Close-up of successful entrepreneur",
        },
        {
          name: "Sophia M.",
          handle: "@SophiaM",
          testimonial: "A perfect little escape! Delicious pastries and a calm atmosphere to start the day.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-professional-portrait-confident-young-woman-office-blouse-turn-head-smiling-self-assured-standing-white-wall_176420-34299.jpg",
          imageAlt: "Business professional. Portrait of confident young woman",
        },
      ]}
      testimonialRotationInterval={5000}
      buttons={[
        {
          text: "View Menu",
          href: "#menu",
        },
        {
          text: "Visit Us Today",
          href: "#visit-us",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-barista-with-coffee-beans_23-2148865559.jpg?_wi=1"
      imageAlt="Fresh cappuccino with latte art and a cozy café setting"
      showBlur={true}
      textPosition="bottom"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Welcome to KoffiHuys"
      description="At KoffiHuys, we believe every cup tells a story. Located within Eden Medi Spa in Heatherlands, George, our café offers a peaceful retreat where guests can enjoy expertly crafted coffee, freshly prepared meals, and warm hospitality. Whether you're stopping by for your morning cappuccino, meeting friends, or taking a break from a busy day, KoffiHuys provides the perfect environment to relax and recharge."
      imageSrc="http://img.b2bpic.net/free-photo/happy-friends-sitting-cafe_23-2148422400.jpg"
      imageAlt="Interior of KoffiHuys coffee shop with cozy seating"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      carouselMode="buttons"
      products={[
        {
          id: "1",
          name: "Cappuccino",
          price: "R35",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-cake-chocolate_1388-154.jpg",
          imageAlt: "Cappuccino with latte art",
        },
        {
          id: "2",
          name: "Brownie",
          price: "R45",
          imageSrc: "http://img.b2bpic.net/free-photo/overhead-shot-freshly-baked-brownies-wooden-board_181624-25041.jpg",
          imageAlt: "Freshly baked chocolate brownie",
        },
        {
          id: "3",
          name: "Bacon Frittata",
          price: "R65",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-egg-with-asparagus_1220-111.jpg",
          imageAlt: "Delicious bacon frittata",
        },
        {
          id: "4",
          name: "Latte",
          price: "R40",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-trendy-delicious-fresh-dalgona-coffee-with-milk-white-wood-table_181624-18458.jpg",
          imageAlt: "Smooth latte in a glass",
        },
        {
          id: "5",
          name: "Americano",
          price: "R30",
          imageSrc: "http://img.b2bpic.net/free-photo/layered-desserts-with-toppings-black-background_23-2148028572.jpg",
          imageAlt: "Classic Americano in a mug",
        },
        {
          id: "6",
          name: "Croissant",
          price: "R38",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-croissant-coffee-wooden-table_23-2148230537.jpg",
          imageAlt: "Flaky butter croissant",
        },
      ]}
      title="Our Delicious Menu"
      description="Discover a delightful selection of expertly crafted coffee, refreshing beverages, and freshly prepared treats."
      buttons={[
        {
          text: "View Full Menu",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Exceptional Coffee",
          description: "Expertly prepared coffee made from premium, ethically sourced beans for a truly rich flavor.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-close-up-young-beautiful-girl-street_1153-9652.jpg",
          imageAlt: "woman smiling portrait diverse",
        },
        {
          title: "Friendly Service",
          description: "Experience warm hospitality and attentive staff who are always happy to make your visit special.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-barista-with-coffee-beans_23-2148865559.jpg?_wi=2",
          imageAlt: "woman smiling portrait diverse",
        },
        {
          title: "Peaceful Atmosphere",
          description: "A quiet and cozy café environment, perfect for relaxing, focused work, or casual catch-ups.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-stylish-pretty-young-woman-look-professional-cross-hands-chest-smiling-confident-camera-wear-glasses-standing-near-reception-office-hall-discuss-business_197531-22165.jpg?_wi=2",
          imageAlt: "woman smiling portrait diverse",
        },
        {
          title: "Convenient Location",
          description: "Situated inside Eden Medi Spa in Heatherlands, offering easy access and a serene escape.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-businessman-conference-room-thinking-about-future_482257-25787.jpg?_wi=2",
          imageAlt: "woman smiling portrait diverse",
        },
      ]}
      title="Why Our Guests Love KoffiHuys"
      description="We're dedicated to providing an unparalleled coffee experience and a welcoming environment for everyone."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      carouselMode="buttons"
      testimonials={[
        {
          id: "1",
          name: "Jacqueline V.",
          handle: "@JacquelineV",
          testimonial: "I love grabbing a morning coffee from KoffiHuys!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-smiling-female-model-woman-glasses-with-cup-coffee-leans-wall-home_1258-202819.jpg",
          imageAlt: "Jacqueline V.",
        },
        {
          id: "2",
          name: "Chrisna V.",
          handle: "@ChrisnaV",
          testimonial: "Good coffee and friendly service.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-taking-coffee_329181-11917.jpg",
          imageAlt: "Chrisna V.",
        },
        {
          id: "3",
          name: "Sarah P.",
          handle: "@SarahP",
          testimonial: "The best place in George for a quiet coffee meeting. Excellent quality and lovely staff.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-with-olives-beer_23-2147680964.jpg",
          imageAlt: "Sarah P.",
        },
        {
          id: "4",
          name: "John D.",
          handle: "@JohnD",
          testimonial: "Consistently great coffee and delicious pastries. A true gem within the spa.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/confident-bearded-man-keeping-thumb-up-looking-happy-white-background-attractive-guy-smiling-camera-showing-approved-sign-isolated_574295-6108.jpg",
          imageAlt: "John D.",
        },
        {
          id: "5",
          name: "Lisa K.",
          handle: "@LisaK",
          testimonial: "The atmosphere is so peaceful, and their latte is simply divine. A must-visit!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-with-kebab_23-2148773545.jpg",
          imageAlt: "Medium shot smiley woman with kebab",
        },
      ]}
      showRating={true}
      title="What Our Guests Say"
      description="Hear directly from our happy customers about their delightful experiences at KoffiHuys. ★★★★★ 4.9/5 Google Rating"
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      carouselMode="buttons"
      products={[
        {
          id: "g1",
          name: "Perfect Cappuccino",
          price: "",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-tea-table_181624-60219.jpg",
          imageAlt: "Close-up of a cappuccino with intricate latte art",
        },
        {
          id: "g2",
          name: "Coffee Preparation",
          price: "",
          imageSrc: "http://img.b2bpic.net/free-photo/new-shiny-coffee-machine-coffee-shop-is-ready-start-making-coffee_613910-17361.jpg",
          imageAlt: "Barista pouring espresso shot for coffee preparation",
        },
        {
          id: "g3",
          name: "Assorted Pastries",
          price: "",
          imageSrc: "http://img.b2bpic.net/free-photo/croissants-tray_23-2147985149.jpg",
          imageAlt: "Display of various freshly baked pastries and brownies",
        },
        {
          id: "g4",
          name: "Hearty Breakfast",
          price: "",
          imageSrc: "http://img.b2bpic.net/free-photo/pan-with-omelet-boiled-eggs-cheese-tomato-mushrooms_114579-24702.jpg",
          imageAlt: "A savory breakfast dish with eggs and fresh ingredients",
        },
        {
          id: "g5",
          name: "Cozy Seating Area",
          price: "",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-sitting-cafe-drinking-coffee-working-computer_1303-14730.jpg",
          imageAlt: "Comfortable seating area with warm lighting in the cafe",
        },
        {
          id: "g6",
          name: "Inviting Interior",
          price: "",
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-wicker-lamps-ceiling-inside-building_181624-47099.jpg",
          imageAlt: "Modern and elegant interior atmosphere of KoffiHuys",
        },
      ]}
      title="A Glimpse of KoffiHuys"
      description="Explore our cozy café, delightful beverages, and delicious treats through our curated image gallery."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq1",
          title: "What are your operating hours?",
          content: "KoffiHuys is open daily. Our closing time is 5:00 PM. Please call us for specific holiday hours.",
        },
        {
          id: "faq2",
          title: "Do you offer Wi-Fi for remote work?",
          content: "Yes, we provide complimentary high-speed Wi-Fi, making KoffiHuys an ideal spot for remote work and study.",
        },
        {
          id: "faq3",
          title: "Can I view the full menu online?",
          content: "Our full menu is available in-store. We frequently update our specials with seasonal offerings.",
        },
        {
          id: "faq4",
          title: "Do you have options for dietary restrictions?",
          content: "We offer a selection of dairy-free milk alternatives and some gluten-free snack options. Please ask our staff for details on ingredients.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find answers to common questions about KoffiHuys, our menu, services, and location."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="visit-us" data-section="visit-us">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      text="Visit KoffiHuys\n1 Forest Road, Heatherlands, George, 6529\nPhone: 044 868 0024\nOpen Daily, Closing Time: 5:00 PM"
      buttons={[
        {
          text: "Get Directions",
          href: "https://www.google.com/maps/dir/?api=1&destination=KoffiHuys,1+Forest+Road,Heatherlands,George,South+Africa",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Location",
          items: [
            {
              label: "1 Forest Road, Heatherlands, George",
              href: "https://www.google.com/maps?q=KoffiHuys,1+Forest+Road,Heatherlands,George",
            },
            {
              label: "044 868 0024",
              href: "tel:+27448680024",
            },
          ],
        },
        {
          title: "Explore",
          items: [
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Reviews",
              href: "#reviews",
            },
            {
              label: "Gallery",
              href: "#gallery",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Facebook",
              href: "#",
            },
            {
              label: "Instagram",
              href: "#",
            },
          ],
        },
      ]}
      logoText="KoffiHuys"
      copyrightText="© 2024 KoffiHuys. All rights reserved. Crafting memorable coffee experiences, one cup at a time."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
