import ContactCta from '@/components/sections/contact/ContactCta';
import FeaturesBentoGrid from '@/components/sections/features/FeaturesBentoGrid';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import HeroBillboardTiltedCarousel from '@/components/sections/hero/HeroBillboardTiltedCarousel';
import TestimonialRatingCards from '@/components/sections/testimonial/TestimonialRatingCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboardTiltedCarousel
      tag="Boutique Web Studio"
      title="Websites Built to Reach Further"
      description="We combine strategy, design, and code to launch professional, high-converting websites in days, not months. No fluff, just results."
      primaryButton={{
        text: "Get Started",
        href: "/contact",
      }}
      secondaryButton={{
        text: "View Services",
        href: "/services",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-futuristic-music-room_23-2151072904.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/caucasian-software-developer-signaling-screen-data-breach-deactivated-security-system-tech-engineer-observing-multiple-system-security-breaches-caused-by-overloaded-storage-servers_482257-40529.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendered-design-elements-assortment_23-2148996774.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-men-working-office_23-2147668772.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/communication-social-media-icons-personal-computer_23-2150781057.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/empty-desk-luxurious-loft-apartment-with-modern-minimalist-design_482257-126418.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services-bento" data-section="services-bento">
    <SectionErrorBoundary name="services-bento">
          <FeaturesBentoGrid
      tag="Our Expertise"
      title="Strategy-First Development"
      description="We bridge the gap between creative design and technical performance."
      features={[
        {
          title: "Website Design",
          description: "Custom layouts tailored to your business goals.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-work-office-using-computer-looking-aside_171337-6822.jpg",
        },
        {
          title: "Brand Strategy",
          description: "Defining your unique voice to stand out.",
          imageSrc: "http://img.b2bpic.net/free-photo/female-web-designer-with-papers-notes-office_23-2149749879.jpg",
        },
        {
          title: "SEO Setup",
          description: "Foundational optimization to ensure visibility.",
          imageSrc: "http://img.b2bpic.net/free-photo/website-development-layout-sketch-drawing_53876-124188.jpg",
        },
        {
          title: "Rapid Launch",
          description: "Deploying your professional site in record time.",
          imageSrc: "http://img.b2bpic.net/free-photo/design-creative-visual-trendy-ideas-style-purpose_53876-16492.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="work-process" data-section="work-process">
    <SectionErrorBoundary name="work-process">
          <FeaturesImageBento
      tag="3-Step Process"
      title="How We Build Your Reach"
      description="A streamlined approach to professional digital growth."
      items={[
        {
          title: "Discover",
          description: "Deep dive into your business needs.",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-investment-expert-works-home-analyzing-financial-statistics_482257-120570.jpg",
        },
        {
          title: "Strategy",
          description: "Crafting your custom brand narrative.",
          imageSrc: "http://img.b2bpic.net/free-photo/coworking-photographers-with-gadget-desk_1098-21640.jpg",
        },
        {
          title: "Design",
          description: "Visualizing your unique brand identity.",
          imageSrc: "http://img.b2bpic.net/free-photo/make-up-product-light_52683-105035.jpg",
        },
        {
          title: "Build",
          description: "Development tailored for performance.",
          imageSrc: "http://img.b2bpic.net/free-photo/desk-flat-lay-with-tablet_52683-86163.jpg",
        },
        {
          title: "Refine",
          description: "Optimizing every detail for conversion.",
          imageSrc: "http://img.b2bpic.net/free-photo/shoulder-view-startup-employee-analyzing-business-key-performance-indicators-laptop-screen-sitting-desk-close-focus-portable-computer-display-with-sales-results_482257-31286.jpg",
        },
        {
          title: "Launch",
          description: "Taking your professional site live.",
          imageSrc: "http://img.b2bpic.net/free-photo/couple-looking-laptop-screen_23-2147826859.jpg",
        },
        {
          title: "Scale",
          description: "Growing your digital presence over time.",
          imageSrc: "http://img.b2bpic.net/free-photo/ai-startup-intern-holding-laptop-asks-questions-senior-technician_482257-118733.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialRatingCards
      tag="Client Success"
      title="Trusted by Growing Businesses"
      description="See why local businesses choose Reach Design Labs."
      testimonials={[
        {
          name: "Sarah Miller",
          role: "Boutique Owner",
          quote: "The strategy was top-notch. Our site was launched in days!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-smiling-with-arms-crossed_1187-3243.jpg",
        },
        {
          name: "James Chen",
          role: "Tech Founder",
          quote: "Finally found a studio that gets the no-fluff business mindset.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-beautiful-strict-woman-glasses_1262-1732.jpg",
        },
        {
          name: "Maria Lopez",
          role: "Creative Director",
          quote: "Reach Design Labs transformed our digital visibility overnight.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-young-businessman-holding-disposable-coffee-cup-hand-looking-camera_23-2148176166.jpg",
        },
        {
          name: "David Thorne",
          role: "Law Firm Principal",
          quote: "Professional, fast, and exactly what we needed to scale.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/indoor-side-view-amazing-happy-young-african-american-female-with-afro-hairstyle-smiling-broadly-keeping-arms-her-chest-listening-nice-music-radio-baking-pie-cozy-kitchen_343059-2650.jpg",
        },
        {
          name: "Elena Ross",
          role: "Consultant",
          quote: "Best investment we made for our brand strategy and web design.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-businesswoman-with-notebook-holding-her-diary-planner-sitting-office_1258-194721.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact-cta" data-section="contact-cta">
    <SectionErrorBoundary name="contact-cta">
          <ContactCta
      tag="Let's Reach Further"
      text="Ready to launch a professional website without the agency bloat?"
      primaryButton={{
        text: "Get a Free Site Consultation",
        href: "/contact",
      }}
      secondaryButton={{
        text: "View Our Services",
        href: "/services",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
