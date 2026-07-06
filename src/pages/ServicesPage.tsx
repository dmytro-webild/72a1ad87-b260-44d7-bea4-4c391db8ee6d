import AboutTextSplit from '@/components/sections/about/AboutTextSplit';
import PricingHighlightedCards from '@/components/sections/pricing/PricingHighlightedCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function ServicesPage() {
  return (
    <>
  <div id="services-detail" data-section="services-detail">
    <SectionErrorBoundary name="services-detail">
          <PricingHighlightedCards
      tag="Our Packages"
      title="Simple, Scalable Pricing"
      description="Choose the perfect foundation for your digital growth."
      plans={[
        {
          tag: "Essential",
          price: "$1,500",
          description: "Perfect for launching a professional presence.",
          features: [
            "Custom Design",
            "Mobile Optimization",
            "Basic SEO",
          ],
          primaryButton: {
            text: "Choose Starter",
            href: "/contact",
          },
        },
        {
          tag: "Popular",
          price: "$3,500",
          description: "Built for growth and lead generation.",
          features: [
            "Advanced SEO",
            "Content Strategy",
            "Speed Optimization",
            "3-Month Support",
          ],
          highlight: "Most Popular",
          primaryButton: {
            text: "Choose Growth",
            href: "/contact",
          },
        },
        {
          tag: "Bespoke",
          price: "Custom",
          description: "Fully tailored digital solutions.",
          features: [
            "Brand Identity",
            "Custom Web App",
            "Continuous Growth Support",
          ],
          primaryButton: {
            text: "Discuss Custom",
            href: "/contact",
          },
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services-content" data-section="services-content">
    <SectionErrorBoundary name="services-content">
          <AboutTextSplit
      title="Our Services"
      descriptions={[
        "Our core focus is clarity and performance. We strip away the complexity of traditional agencies to deliver high-quality, professional websites tailored for the local market.",
        "Every package includes our core strategy methodology, ensuring your site doesn't just look good, but works hard for your business from day one.",
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
