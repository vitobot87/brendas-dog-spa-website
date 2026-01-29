"use client";

import Image from "next/image";
import { useState } from "react";

const basePath = process.env.NODE_ENV === "production" ? "/brendas-dog-spa-website" : "";

const galleryImages = Array.from({ length: 16 }, (_, i) => ({
  src: `${basePath}/gallery/dog_${i + 1}.jpg`,
  alt: `Happy groomed dog ${i + 1}`,
}));

const services = [
  {
    name: "Toy Dogs",
    example: "Yorkies, Chihuahuas",
    price: "$66",
  },
  {
    name: "Small Dogs",
    example: "Shih Tzu, Maltese",
    price: "$70",
  },
  {
    name: "Medium Dogs",
    example: "Cocker Spaniel, Beagle",
    price: "$85",
  },
];

const reviews = [
  {
    text: "Every time my dogs get to see Brenda their joy is overwhelming, she is the most genuine and kind person I know. We have been coming to the spa for years and would never stop as long as she keeps working. I highly recommend everyone to come and bring their dogs. They will be treated like family and cared for by loving hands.",
    author: "Ana M Ramirez",
    source: "Facebook",
  },
  {
    text: "Brenda is an animal lover who knows her dogs. She helped me to improve my Golden Retriever's skin condition. She always wants the best for your pet.",
    author: "Katherine Zajaczkowski",
    source: "Facebook",
  },
  {
    text: "I've taken Maverick to Brenda's dog spa twice now, and both times he has been happy and looked great. I've spent a great deal of time speaking with Brenda, and she is obviously very concerned with the welfare of her guests and takes a lot of pride in her work!",
    author: "Bruce A.",
    source: "Yelp",
  },
  {
    text: "My dog is timid and nervous and unfortunately had a couple negative experiences as a pup with other groomers. Brenda is so good with her!",
    author: "Joanne Kirkman",
    source: "Google",
  },
];

const features = [
  {
    icon: "🏠",
    title: "Cage-Free",
    description: "Dogs are never crated. They relax in a calm, open environment.",
  },
  {
    icon: "💝",
    title: "One-on-One Attention",
    description: "Each dog is the sole focus. No assembly-line grooming.",
  },
  {
    icon: "⏰",
    title: "Under 2 Hours",
    description: "Quick turnaround so your pup isn't away from home long.",
  },
  {
    icon: "🩺",
    title: "Vet Tech Background",
    description: "Medical knowledge to spot skin issues and handle special needs.",
  },
];

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <main className="bg-white dark:bg-gray-950">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src={`${basePath}/logo-square.png`}
              alt="Brenda's Dog Spa"
              width={48}
              height={48}
              className="rounded-lg"
            />
            <span className="font-bold text-lg text-gray-900 dark:text-white">Brenda&apos;s Dog Spa</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-gray-600 dark:text-gray-300 hover:text-[#4ECDC4] transition-colors">About</a>
            <a href="#services" className="text-gray-600 dark:text-gray-300 hover:text-[#4ECDC4] transition-colors">Services</a>
            <a href="#gallery" className="text-gray-600 dark:text-gray-300 hover:text-[#4ECDC4] transition-colors">Gallery</a>
            <a href="#reviews" className="text-gray-600 dark:text-gray-300 hover:text-[#4ECDC4] transition-colors">Reviews</a>
          </nav>
          <a
            href="tel:905-828-0999"
            className="bg-[#4ECDC4] hover:bg-[#3DB9B0] text-white font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Call Now
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#4ECDC4] to-[#2FA59C] pt-16">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Where Every Pup Gets the Royal Treatment
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            Cage-free grooming with patience, love, and 30+ years of expertise. Your dog deserves a spa day.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:905-828-0999"
              className="bg-white text-[#4ECDC4] font-bold px-8 py-4 rounded-lg text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Book Your Appointment
            </a>
            <a
              href="#services"
              className="bg-transparent border-2 border-white text-white font-bold px-8 py-4 rounded-lg text-lg hover:bg-white/10 transition-colors"
            >
              View Services
            </a>
          </div>
          <p className="mt-6 text-white/80">
            <span className="font-semibold">4.3 stars</span> from 121 reviews
          </p>
        </div>
      </section>

      {/* Features Strip */}
      <section className="bg-[#FFF8E7] dark:bg-gray-900 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="text-4xl mb-2">{feature.icon}</div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Meet Brenda
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                For over 30 years, Brenda has dedicated her life to caring for pets. From her early days as a veterinary technician to managing Toronto&apos;s largest dog boarding facility, she discovered her true calling: making dogs look and feel their absolute best.
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                At Brenda&apos;s Dog Spa, your furry family member receives one-on-one attention in a calm, cage-free environment. No waiting for hours in a kennel. No assembly-line grooming. Just patient, loving care from someone who treats every dog as if it were her own.
              </p>
              <blockquote className="border-l-4 border-[#4ECDC4] pl-4 italic text-gray-700 dark:text-gray-300 my-6">
                &ldquo;I strive to make the grooming experience a pleasure for both you and your dog. It is important to me to give your pet positive reinforcement and work patiently at their pace.&rdquo;
              </blockquote>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Image
                  src={`${basePath}/gallery/dog_1.jpg`}
                  alt="Groomed dog"
                  width={300}
                  height={300}
                  className="rounded-lg shadow-lg object-cover w-full aspect-square"
                />
                <Image
                  src={`${basePath}/gallery/dog_5.jpg`}
                  alt="Groomed dog"
                  width={300}
                  height={300}
                  className="rounded-lg shadow-lg object-cover w-full aspect-square"
                />
                <Image
                  src={`${basePath}/gallery/dog_9.jpg`}
                  alt="Groomed dog"
                  width={300}
                  height={300}
                  className="rounded-lg shadow-lg object-cover w-full aspect-square"
                />
                <Image
                  src={`${basePath}/gallery/dog_13.jpg`}
                  alt="Groomed dog"
                  width={300}
                  height={300}
                  className="rounded-lg shadow-lg object-cover w-full aspect-square"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-4">
            Our Services
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Complete spa experience including bath with SOOS shampoo/conditioner, hand blow dry, brush out, haircut, ear cleaning, and nail trim & dremel.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {services.map((service) => (
              <div
                key={service.name}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{service.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{service.example}</p>
                <p className="text-3xl font-bold text-[#4ECDC4]">{service.price}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Puppy&apos;s First Visit</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Gentle introduction package for puppies. We help your little one feel comfortable with grooming, setting them up for stress-free spa days for life.
              </p>
              <p className="text-3xl font-bold text-[#4ECDC4]">$30</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Nail Trimming</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Quick drop-in service available Tuesday through Saturday. Just two minutes for perfectly trimmed nails.
              </p>
              <p className="text-3xl font-bold text-[#4ECDC4]">$20</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-4">
            Happy Pups Gallery
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-center mb-12">
            See the amazing transformations from our spa
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300"
            onClick={() => setSelectedImage(null)}
          >
            &times;
          </button>
          <button
            className="absolute left-4 text-white text-4xl hover:text-gray-300"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage((prev) => (prev === 0 ? galleryImages.length - 1 : (prev ?? 0) - 1));
            }}
          >
            &#8249;
          </button>
          <Image
            src={galleryImages[selectedImage].src}
            alt={galleryImages[selectedImage].alt}
            width={800}
            height={800}
            className="max-h-[80vh] w-auto object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-4 text-white text-4xl hover:text-gray-300"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage((prev) => ((prev ?? 0) + 1) % galleryImages.length);
            }}
          >
            &#8250;
          </button>
        </div>
      )}

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-[#FFF8E7] dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-4">
            What Pet Parents Say
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-center mb-12">
            4.3 stars from 121 reviews
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
              >
                <div className="flex gap-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">&ldquo;{review.text}&rdquo;</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {review.author}
                  <span className="text-gray-500 dark:text-gray-400 font-normal"> - {review.source}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Book Your Appointment
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Ready to give your pup the royal treatment? Give us a call to book. We offer flexible scheduling including evenings and Sundays.
              </p>
              <div className="space-y-4">
                <a
                  href="tel:905-828-0999"
                  className="flex items-center gap-3 text-lg text-gray-700 dark:text-gray-300 hover:text-[#4ECDC4] transition-colors"
                >
                  <span className="text-2xl">📞</span>
                  <span className="font-semibold">(905) 828-0999</span>
                </a>
                <div className="flex items-start gap-3 text-lg text-gray-700 dark:text-gray-300">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="font-semibold">2171 Dunwin Dr, Unit 10</p>
                    <p>Mississauga, ON L5L 1X2</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-lg text-gray-700 dark:text-gray-300">
                  <span className="text-2xl">🕐</span>
                  <div>
                    <p className="font-semibold">Hours</p>
                    <p>Tuesday - Saturday</p>
                    <p>Evenings & Sundays by appointment</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex gap-4">
                <a
                  href="https://www.facebook.com/BrensDogSpa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Facebook
                </a>
                <a
                  href="https://www.instagram.com/brendasdogspa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  Instagram
                </a>
              </div>
            </div>
            <div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2889.7956849775584!2d-79.6463!3d43.5584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b409c1e0def03%3A0x123456789!2s2171%20Dunwin%20Dr%2C%20Mississauga%2C%20ON!5e0!3m2!1sen!2sca!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-[#4ECDC4] to-[#2FA59C]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Your Dog Deserves a Spa Day
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Cage-free, one-on-one attention, under 2 hours. Book now!
          </p>
          <a
            href="tel:905-828-0999"
            className="inline-block bg-white text-[#4ECDC4] font-bold px-8 py-4 rounded-lg text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            Call (905) 828-0999
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src={`${basePath}/logo-square.png`}
                  alt="Brenda's Dog Spa"
                  width={48}
                  height={48}
                  className="rounded-lg"
                />
                <span className="font-bold text-lg">Brenda&apos;s Dog Spa</span>
              </div>
              <p className="text-gray-400">
                Premium cage-free dog grooming in Mississauga since 2014.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
                <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>(905) 828-0999</li>
                <li>2171 Dunwin Dr, Unit 10</li>
                <li>Mississauga, ON L5L 1X2</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} Brenda&apos;s Dog Spa. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
