import React, { useEffect, useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { MissionCard } from '../components/ui/MissionCard';
import { TestimonialCard } from '../components/ui/TestimonialCard';
import { FeatureCard } from '../components/ui/FeatureCard';
import { ValueCard } from '../components/ui/ValueCard';
import { getPosts, Post } from '../services/wordpress';
export function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function fetchPosts() {
      setLoading(true);
      const fetchedPosts = await getPosts(1, 3);
      setPosts(fetchedPosts);
      setLoading(false);
    }
    fetchPosts();
  }, []);
  return <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-purple-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              AFRICA CENTER HONG KONG
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              We are a platform & creative hub that fosters value-creating
              interactions between African and non-African communities in Asia
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" size="large" className="bg-white text-blue-700 hover:bg-gray-100">
                Learn More
              </Button>
              <Button variant="outline" size="large" className="border-white text-white hover:bg-blue-700">
                Newsletter
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Rebranding Message */}
      <section className="py-10 bg-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Rebranding Blackness in Asia
          </h2>
          <p className="text-xl text-gray-600">
            African Solutions for Glocal Issues
          </p>
        </div>
      </section>
      {/* Featured Programs */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Featured Programs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard title="We have Moved" imageSrc="https://www.africacenterhk.com/wp-content/uploads/we-moved-1024x576.png" url="/directions" />
            <FeatureCard title="Christmas Camp Open for Sign-up!" imageSrc="https://www.africacenterhk.com/wp-content/uploads/Afro-multi-activity-camp-summer-christmas-easter-1-1024x576.jpg" url="/afro-multi-activity-christmas-camp-2025" />
            <FeatureCard title="Newly Added Event for Art Lovers!" imageSrc="https://www.africacenterhk.com/wp-content/uploads/Cool-Africa-Craft-Crunch-1024x576.png" url="/events" />
            <FeatureCard title="Kids' Afterschool Activities" imageSrc="https://www.africacenterhk.com/wp-content/uploads/ACHK-Banner-Cool-Africa-Tots-Art-Playgroup-Junior-Art-Class.png" url="/cool-africa-programs" />
            <FeatureCard title="Diversity, Equity & Inclusion (Team Building Activities)" imageSrc="https://www.africacenterhk.com/wp-content/uploads/Team-Building-1-1-1-1024x688.jpeg" url="/diversity-equity-inclusion-workshop" />
            <FeatureCard title="Injera Night! Ethiopian Culinary Experience" imageSrc="https://www.africacenterhk.com/wp-content/uploads/1-33-1024x512.png" url="/ethiopian-eritrean-private-dinner" />
          </div>
        </div>
      </section>
      {/* Mission Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            We work for a future where Africa has an equal footing
          </h2>
          <h3 className="text-2xl font-bold text-center mb-12">Missions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <MissionCard title="Rebranding Blackness" description="Blackness is often associated with danger and/or vulnerability, we challenge this perception and offer an opportunity to appreciate and benefit from accurate representations of blackness." url="https://themilsource.com/2021/12/03/how-africa-center-hong-kong-founder-and-ceo-innocent-mutanga-is-rebranding-africa/" />
            <MissionCard title="Connecting Communities" description="We aim to become the biggest uniquely African platform in Asia to connect and build communities across ethnic groups, gender, socio-economic status, etc., and facilitate value-exchange between these communities." url="https://www.africacenterhk.com/2022/04/26/connecting-communities-april-2022%ef%bc%89/" />
            <MissionCard title="Black Consciousness" description="We champion an African perspective, especially the need for consciousness of the power dynamics rooted in colonialism and the need for self-love. We emphasize the value and need of an African perspective in today's uncertain world." url="https://www.africacenterhk.com/2021/10/19/our-hairstory-oct-2021/" />
          </div>
        </div>
      </section>
      {/* Values Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ValueCard title="Diversity" description="We welcome and appreciate different perspectives" />
            <ValueCard title="Curiosity" description="We value curiosity" />
            <ValueCard title="Empathy" description="We encourage and cultivate stepping into other's shoes and see the world through their own eyes" />
            <ValueCard title="Dignity" description="We prioritize dignity in our interactions" />
          </div>
        </div>
      </section>
      {/* Photo Gallery Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Photo Gallery
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src="https://www.africacenterhk.com/wp-content/uploads/Drum-Africa-Center-Hong-Kong.jpeg" alt="Africa Center Activities" className="w-full h-64 object-cover rounded-lg shadow-md" />
            <img src="https://www.africacenterhk.com/wp-content/uploads/WhatsApp-Image-2024-10-03-at-4.49.52-PM-1024x576.jpeg" alt="Africa Center Event" className="w-full h-64 object-cover rounded-lg shadow-md" />
            <img src="https://www.africacenterhk.com/wp-content/uploads/CKM-Tour-1024x692.png" alt="Chungking Mansions Tour" className="w-full h-64 object-cover rounded-lg shadow-md" />
            <img src="https://www.africacenterhk.com/wp-content/uploads/1-33-1024x512.png" alt="Ethiopian Culinary Experience" className="w-full h-64 object-cover rounded-lg shadow-md" />
          </div>
        </div>
      </section>
      {/* Testimonials Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Client Testimonials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard quote="It is a fun and family-friendly space to find heartwarming African food and direct connection to the local African community. The center is for everyone, where they can freely express themselves and their ideas." name="Laura Akech" title="English Teacher" imageSrc="https://www.africacenterhk.com/wp-content/uploads/cropped-Screenshot-2023-01-05-at-11.41.18.png" />
            <TestimonialCard quote="The Africa Center is a turning point for the African communities within Hong Kong, and for those who wish to learn and integrate with the community not just within the city, but through out the African diaspora." name="Felix" title="Researcher" imageSrc="https://www.africacenterhk.com/wp-content/uploads/cropped-Screenshot-2023-01-05-at-11.41.23.png" />
            <TestimonialCard quote="I value the 'African Literature Book Club' as I value Women's Day and Black History Month because African literature deserves a spotlight." name="Daniela Lusan" title="Radio Show Host" imageSrc="https://www.africacenterhk.com/wp-content/uploads/2020/09/Daniela.png" />
          </div>
        </div>
      </section>
      {/* Newsletter Section */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              Subscribe to our online newsletter!
            </h2>
            <p className="mb-8">
              Stay updated with our latest news, events, and programs
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input type="email" placeholder="Your email address" className="px-4 py-3 rounded-md flex-grow text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <Button variant="primary" className="bg-white text-blue-700 hover:bg-gray-100 whitespace-nowrap">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>;
}