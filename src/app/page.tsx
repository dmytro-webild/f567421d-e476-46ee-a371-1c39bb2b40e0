"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Award, Leaf, Images, Star, HelpCircle, Sparkles, Building2, Trophy, Users, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="small"
      sizing="mediumLargeSizeLargeTitles"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="layered"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="texas landscapping "
          navItems={[
            { name: "Portfolio", id: "portfolio" },
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardTestimonial
          title="Luxury Landscapes Designed, Built, and Perfected"
          description="Transform your outdoor space into a premium retreat. Explore 15 years of award-winning landscaping projects and discover why 500 satisfied clients trust us with their most valuable properties."
          background={{ variant: "radial-gradient" }}
          tag="Premium Portfolio"
          tagIcon={Award}
          tagAnimation="slide-up"
          buttons={[
            { text: "View Our Portfolio", href: "#portfolio" },
            { text: "Get a Consultation", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          mediaAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/pool-umbrellas-hammocks-seen-from_1203-296.jpg"
          imageAlt="Premium luxury estate landscape design transformation"
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/fashionable-young-woman-posing-with-suitcase-standing-hotel-hallway_23-2148033329.jpg", alt: "Premium client testimonial" },
            { src: "http://img.b2bpic.net/free-photo/portrait-successful-businesswoman-with-charming-smile-posing-street-with-interesting-architecture-background_613910-3354.jpg", alt: "Satisfied client review" },
            { src: "http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661589.jpg", alt: "Award-winning project client" },
            { src: "http://img.b2bpic.net/free-photo/young-serious-man-jacket-holding-laptop-computer-while-standing_171337-19838.jpg", alt: "Commercial client feedback" }
          ]}
          avatarText="From 500+ satisfied clients"
          testimonials={[
            {
              name: "Victoria Sterling",              handle: "@victorialifestyle",              testimonial: "Transformed our estate into an outdoor masterpiece. The attention to detail and craftsmanship exceeded all expectations.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/fashionable-young-woman-posing-with-suitcase-standing-hotel-hallway_23-2148033329.jpg?_wi=1",              imageAlt: "Victoria Sterling, luxury homeowner"
            },
            {
              name: "Michael Chen",              handle: "@chenproperties",              testimonial: "Manages our corporate campus landscaping with professionalism and innovation. Highly recommended for premium projects.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-successful-businesswoman-with-charming-smile-posing-street-with-interesting-architecture-background_613910-3354.jpg?_wi=1",              imageAlt: "Michael Chen, commercial property manager"
            },
            {
              name: "Alexandra Rossi",              handle: "@rossidesign",              testimonial: "Their design expertise brought our vision to life. Every plant, stone, and detail was perfectly executed.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661589.jpg?_wi=1",              imageAlt: "Alexandra Rossi, luxury homebuyer"
            },
            {
              name: "James Whitmore",              handle: "@whitmorecorp",              testimonial: "15 years of consistent excellence. They understand premium landscaping like no one else.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/young-serious-man-jacket-holding-laptop-computer-while-standing_171337-19838.jpg?_wi=1",              imageAlt: "James Whitmore, facility manager"
            }
          ]}
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Award-Winning Excellence Since 2009"
          metrics={[
            { icon: Trophy, label: "Industry Awards", value: "47+" },
            { icon: Users, label: "Satisfied Clients", value: "500+" },
            { icon: Zap, label: "Projects Completed", value: "1,200+" }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardNineteen
          title="Premium Landscaping Services"
          description="From concept to completion, we deliver comprehensive landscaping solutions tailored to your unique vision and property requirements."
          tag="Our Services"
          tagIcon={Leaf}
          tagAnimation="blur-reveal"
          buttons={[{ text: "Explore Services", href: "#contact" }]}
          buttonAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              tag: "Design",              title: "Landscape Design & Consultation",              subtitle: "Expert design services",              description: "Custom landscape architecture blending aesthetics, functionality, and sustainability for residential estates and commercial properties.",              imageSrc: "http://img.b2bpic.net/free-photo/sofa-chair_74190-437.jpg?_wi=1",              imageAlt: "Professional landscape design consultation"
            },
            {
              id: 2,
              tag: "Installation",              title: "Installation & Construction",              subtitle: "Premium execution",              description: "Expert installation of hardscaping, irrigation systems, lighting, water features, and plantings with meticulous attention to detail.",              imageSrc: "http://img.b2bpic.net/free-photo/path-leads-white-building-green-hill_1304-3762.jpg?_wi=1",              imageAlt: "Professional landscape installation and construction"
            },
            {
              id: 3,
              tag: "Maintenance",              title: "Seasonal & Ongoing Maintenance",              subtitle: "Year-round care",              description: "Comprehensive maintenance programs ensuring your landscape remains pristine through every season with professional horticultural expertise."
            }
          ]}
        />
      </div>

      <div id="portfolio" data-section="portfolio">
        <ProductCardThree
          title="Portfolio Highlights"
          description="Explore our most celebrated landscape transformation projects showcasing our design expertise and dedication to luxury outdoor spaces."
          tag="Featured Projects"
          tagIcon={Images}
          tagAnimation="blur-reveal"
          buttons={[{ text: "View Full Portfolio", href: "#contact" }]}
          buttonAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={true}
          gridVariant="bento-grid"
          animationType="slide-up"
          carouselMode="buttons"
          products={[
            {
              id: "project-1",              name: "Montecito Estate Redesign",              price: "Award Winner 2023",              imageSrc: "http://img.b2bpic.net/free-photo/sofa-chair_74190-437.jpg?_wi=2",              imageAlt: "Luxury Montecito estate landscape transformation"
            },
            {
              id: "project-2",              name: "Corporate Campus Revitalization",              price: "Commercial Excellence",              imageSrc: "http://img.b2bpic.net/free-photo/path-leads-white-building-green-hill_1304-3762.jpg?_wi=2",              imageAlt: "Premium corporate headquarters landscaping project"
            },
            {
              id: "project-3",              name: "Coastal Villa Enhancement",              price: "Residential Masterpiece",              imageSrc: "http://img.b2bpic.net/free-photo/building-night_1127-3370.jpg",              imageAlt: "Luxury coastal villa landscape design and installation"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSixteen
          title="What Our Clients Say"
          description="Real stories from luxury homeowners and commercial property managers who have experienced our premium landscaping expertise."
          tag="Client Reviews"
          tagIcon={Star}
          tagAnimation="blur-reveal"
          buttons={[{ text: "Schedule Consultation", href: "#contact" }]}
          buttonAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="scale-rotate"
          carouselMode="buttons"
          kpiItems={[
            { value: "15+", label: "Years Experience" },
            { value: "500+", label: "Happy Clients" },
            { value: "47+", label: "Industry Awards" }
          ]}
          testimonials={[
            {
              id: "1",              name: "Victoria Sterling",              role: "Luxury Homeowner",              company: "Montecito Estates",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/fashionable-young-woman-posing-with-suitcase-standing-hotel-hallway_23-2148033329.jpg?_wi=2",              imageAlt: "Victoria Sterling testimonial photo"
            },
            {
              id: "2",              name: "Michael Chen",              role: "Commercial Property Manager",              company: "TechCorp Headquarters",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-successful-businesswoman-with-charming-smile-posing-street-with-interesting-architecture-background_613910-3354.jpg?_wi=2",              imageAlt: "Michael Chen testimonial photo"
            },
            {
              id: "3",              name: "Alexandra Rossi",              role: "Luxury Homebuyer",              company: "Coastal Properties Inc",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661589.jpg?_wi=2",              imageAlt: "Alexandra Rossi testimonial photo"
            },
            {
              id: "4",              name: "James Whitmore",              role: "Facility Manager",              company: "Premier Resort Group",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/young-serious-man-jacket-holding-laptop-computer-while-standing_171337-19838.jpg?_wi=2",              imageAlt: "James Whitmore testimonial photo"
            },
            {
              id: "5",              name: "Catherine Lambert",              role: "Design-Conscious Buyer",              company: "Beverly Hills Properties",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/this-is-businessman-which-you-can-trust_329181-15210.jpg",              imageAlt: "Catherine Lambert testimonial photo"
            },
            {
              id: "6",              name: "Elizabeth Park",              role: "Commercial Director",              company: "Luxury Hotels International",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-businessman-with-arms-crossed_23-2147710249.jpg",              imageAlt: "Elizabeth Park testimonial photo"
            }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Luxury Properties"
          description="Preferred landscaping partner for high-end residential estates, boutique hotels, and exclusive commercial developments worldwide."
          tag="Trusted Partners"
          tagIcon={Building2}
          tagAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={true}
          names={["Ritz-Carlton", "Four Seasons", "Peninsula Properties", "Landscape Architects Association", "Green Building Council", "Luxury Developer Alliance", "Country Club Federation", "Commercial Real Estate Network"]}
          logos={[
            "http://img.b2bpic.net/free-vector/golden-elegant-logo-flat-style_52683-14904.jpg",            "http://img.b2bpic.net/free-vector/gradient-oasis-logo-design_23-2149426862.jpg",            "http://img.b2bpic.net/free-vector/mono-line-city-building-town-apartment-logo-business-branding-template-designs-inspiration-isolated-white-background_384344-1350.jpg",            "http://img.b2bpic.net/free-vector/ecologic-company-logo-template_1071-24.jpg",            "http://img.b2bpic.net/free-photo/hand-hold-globe-paper-carving-with-grass-background_53876-14193.jpg",            "http://img.b2bpic.net/free-vector/elegant-business-card-template_23-2148033452.jpg",            "http://img.b2bpic.net/free-vector/reserved-sign-template-design_742173-25410.jpg",            "http://img.b2bpic.net/free-vector/hand-drawn-labels-collection-real-estate-business_23-2150933363.jpg"
          ]}
          showCard={true}
          speed={40}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Find answers to common questions about our landscaping services, design process, and premium offerings."
          tag="Help & Support"
          tagIcon={HelpCircle}
          tagAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="blur-reveal"
          animationType="smooth"
          faqs={[
            {
              id: "1",              title: "What makes your landscaping services premium?",              content: "Our services combine award-winning design expertise, premium materials, meticulous craftsmanship, and personalized attention to detail. With 15 years of experience and 47+ industry awards, we deliver landscape transformations that exceed expectations for luxury estates and commercial properties."
            },
            {
              id: "2",              title: "How does the design consultation process work?",              content: "We begin with an in-depth consultation to understand your vision, property characteristics, and specific needs. Our expert designers then create custom landscape concepts tailored to your aesthetic preferences and functional requirements, with multiple revision rounds until you're completely satisfied."
            },
            {
              id: "3",              title: "Do you handle both residential and commercial projects?",              content: "Yes! We specialize in both luxury residential estates and high-end commercial properties including corporate campuses, boutique hotels, and exclusive resort grounds. Our team adapts our expertise to meet the unique requirements of each project type."
            },
            {
              id: "4",              title: "What is your maintenance program like?",              content: "We offer comprehensive year-round maintenance programs customized to your landscape's specific needs. Services include seasonal plantings, irrigation management, hardscape maintenance, lighting care, and regular horticultural expertise to keep your outdoor space pristine."
            },
            {
              id: "5",              title: "How long does a typical landscape project take?",              content: "Project timelines vary based on scope and complexity. Smaller projects may take 4-8 weeks, while comprehensive estate redesigns can span 3-6 months. We provide detailed timelines during the consultation phase and maintain transparent communication throughout."
            },
            {
              id: "6",              title: "Do you use sustainable landscaping practices?",              content: "Absolutely. We integrate sustainable design principles including drought-resistant plantings, smart irrigation systems, native species selection, and eco-friendly hardscaping materials to create beautiful landscapes that are environmentally responsible."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Ready to Transform?"
          title="Start Your Landscape Journey"
          description="Schedule a complimentary consultation with our award-winning design team. Let's explore how we can transform your property into a luxury outdoor retreat."
          tagIcon={Sparkles}
          tagAnimation="blur-reveal"
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={true}
          inputPlaceholder="Enter your email"
          buttonText="Get Free Consultation"
          termsText="By requesting a consultation, you agree to our Privacy Policy. We'll contact you within 24 hours to confirm your appointment."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          copyrightText="© 2024 Luxury Landscapes. All rights reserved."
          columns={[
            {
              title: "Services",              items: [
                { label: "Landscape Design", href: "#services" },
                { label: "Installation", href: "#services" },
                { label: "Maintenance", href: "#services" },
                { label: "Consultation", href: "#contact" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Portfolio", href: "#portfolio" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Awards", href: "#about" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Contact Us", href: "#contact" },
                { label: "Schedule Tour", href: "#contact" },
                { label: "Get Quote", href: "#contact" },
                { label: "Newsletter", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms & Conditions", href: "#" },
                { label: "Accessibility", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}