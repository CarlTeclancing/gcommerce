import { Comment, PlatformSettings, Post, SpaOwner } from "./types";

export const platformSettings: PlatformSettings = {
  brandName: "SpaSphere",
  tagline: "Mobile-first social discovery for spa owners",
  primaryColor: "#6d28d9",
  secondaryColor: "#14b8a6",
  logoText: "SpaSphere",
  splashHeadline: "Showcase your spa. Connect with clients in seconds.",
  splashSubheadline:
    "A visual-first social platform built for spa owners to grow, engage, and get booked via WhatsApp.",
};

export const spaOwners: SpaOwner[] = [
  {
    id: "owner-1",
    name: "Luxe Haven Spa",
    slug: "luxe-haven",
    location: "Lekki, Lagos",
    bio: "Luxury facials, body therapy, and signature spa rituals with a calming coastal vibe.",
    services: ["Hydra Glow Facial", "Aromatherapy", "Deep Tissue Massage"],
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
    cover:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop",
    whatsapp: "2348091112222",
    isWhatsAppEnabled: true,
    isVisible: true,
    rating: 4.8,
    reviews: 128,
  },
  {
    id: "owner-2",
    name: "Velvet Touch Spa",
    slug: "velvet-touch",
    location: "Abuja, Wuse II",
    bio: "Restorative spa journeys for busy professionals. We blend tradition with modern wellness.",
    services: ["Hot Stone Therapy", "Detox Wrap", "Head Spa"],
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600&auto=format&fit=crop",
    cover:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop",
    whatsapp: "2347065559876",
    isWhatsAppEnabled: true,
    isVisible: true,
    rating: 4.6,
    reviews: 96,
  },
  {
    id: "owner-3",
    name: "Urban Bloom Studio",
    slug: "urban-bloom",
    location: "Victoria Island, Lagos",
    bio: "Modern beauty rituals, bespoke waxing, and glow rituals tailored to your skin.",
    services: ["Glow Ritual", "Spa Manicure", "Brazilian Wax"],
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
    cover:
      "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=1200&auto=format&fit=crop",
    whatsapp: "2348123004455",
    isWhatsAppEnabled: true,
    isVisible: true,
    rating: 4.7,
    reviews: 84,
  },
  {
    id: "owner-4",
    name: "Aura Therapy Lounge",
    slug: "aura-therapy",
    location: "Port Harcourt",
    bio: "Signature wellness treatments, reflexology, and stress relief sessions.",
    services: ["Reflexology", "Prenatal Massage", "Salt Scrub"],
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600&auto=format&fit=crop",
    cover:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
    whatsapp: "2348098887744",
    isWhatsAppEnabled: false,
    isVisible: true,
    rating: 4.5,
    reviews: 52,
  },
  {
    id: "owner-5",
    name: "Serenity Loft Spa",
    slug: "serenity-loft",
    location: "Ibadan",
    bio: "Minimalist, calm, and curated wellness experiences for your mind and body.",
    services: ["Couples Massage", "Body Polish", "Aloe Glow Facial"],
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop",
    cover:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop",
    whatsapp: "2347051198899",
    isWhatsAppEnabled: true,
    isVisible: true,
    rating: 4.9,
    reviews: 142,
  },
  {
    id: "owner-6",
    name: "Oasis Skin & Spa",
    slug: "oasis-skin",
    location: "Enugu",
    bio: "Hydration-focused skin therapy with botanical blends and expert care.",
    services: ["Botanical Facial", "Scalp Therapy", "Melt Away Massage"],
    avatar:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=600&auto=format&fit=crop",
    cover:
      "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=1200&auto=format&fit=crop",
    whatsapp: "2347019922331",
    isWhatsAppEnabled: true,
    isVisible: true,
    rating: 4.4,
    reviews: 40,
  },
];

export const posts: Post[] = [
  {
    id: "post-1",
    ownerId: "owner-1",
    title: "Hydra Glow Facial",
    caption: "Freshly finished glass-skin treatment with vitamin infusions.",
    tags: ["facial", "glow", "hydration"],
    image:
      "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=1200&auto=format&fit=crop",
    likes: 248,
    comments: 32,
    createdAt: "2h ago",
  },
  {
    id: "post-2",
    ownerId: "owner-2",
    title: "Hot Stone Therapy",
    caption: "A deep release session designed to melt away tension.",
    tags: ["massage", "relax"],
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop",
    likes: 190,
    comments: 21,
    createdAt: "6h ago",
  },
  {
    id: "post-3",
    ownerId: "owner-3",
    title: "Glow Ritual",
    caption: "Custom exfoliation + serum layering for luminous skin.",
    tags: ["glow", "ritual"],
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
    likes: 312,
    comments: 45,
    createdAt: "1d ago",
  },
  {
    id: "post-4",
    ownerId: "owner-4",
    title: "Prenatal Comfort",
    caption: "Gentle therapy for expecting mothers in a serene space.",
    tags: ["prenatal", "care"],
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop",
    likes: 145,
    comments: 18,
    createdAt: "1d ago",
  },
  {
    id: "post-5",
    ownerId: "owner-5",
    title: "Couples Reset",
    caption: "A full-body reset designed for two.",
    tags: ["couples", "reset"],
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",
    likes: 410,
    comments: 67,
    createdAt: "2d ago",
  },
  {
    id: "post-6",
    ownerId: "owner-6",
    title: "Botanical Facial",
    caption: "Botanical blends + gentle massage for calm, hydrated skin.",
    tags: ["botanical", "facial"],
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
    likes: 223,
    comments: 19,
    createdAt: "3d ago",
  },
  {
    id: "post-7",
    ownerId: "owner-1",
    title: "Oceanic Body Polish",
    caption: "Soft glow finish with sea-salt exfoliation.",
    tags: ["body", "polish"],
    image:
      "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=1200&auto=format&fit=crop",
    likes: 172,
    comments: 14,
    createdAt: "4d ago",
  },
  {
    id: "post-8",
    ownerId: "owner-2",
    title: "Head Spa Ritual",
    caption: "Scalp therapy and tension release for deep relaxation.",
    tags: ["headspa", "relax"],
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop",
    likes: 201,
    comments: 20,
    createdAt: "4d ago",
  },
  {
    id: "post-9",
    ownerId: "owner-3",
    title: "Waxing Studio",
    caption: "Smooth, soft finish with a clean, modern studio feel.",
    tags: ["waxing", "studio"],
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
    likes: 158,
    comments: 12,
    createdAt: "5d ago",
  },
  {
    id: "post-10",
    ownerId: "owner-5",
    title: "Aloe Glow",
    caption: "Cooling aloe therapy for calm and balanced skin.",
    tags: ["aloe", "facial"],
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop",
    likes: 205,
    comments: 17,
    createdAt: "6d ago",
  },
  {
    id: "post-11",
    ownerId: "owner-6",
    title: "Scalp Therapy",
    caption: "Rooted care for healthy hair and calm minds.",
    tags: ["scalp", "therapy"],
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop",
    likes: 149,
    comments: 9,
    createdAt: "1w ago",
  },
  {
    id: "post-12",
    ownerId: "owner-4",
    title: "Salt Scrub Glow",
    caption: "Exfoliation ritual for silky, renewed skin.",
    tags: ["scrub", "body"],
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop",
    likes: 131,
    comments: 8,
    createdAt: "1w ago",
  },
];

export const comments: Comment[] = [
  {
    id: "comment-1",
    postId: "post-1",
    user: "Nora",
    message: "This glow is unreal!",
    createdAt: "30m ago",
  },
  {
    id: "comment-2",
    postId: "post-1",
    user: "Hassan",
    message: "Booked! Can’t wait to try this facial.",
    createdAt: "1h ago",
  },
  {
    id: "comment-3",
    postId: "post-2",
    user: "Evelyn",
    message: "The vibe is so calming. Love it.",
    createdAt: "2h ago",
  },
];

export const landingGallery = posts.slice(0, 9).map((post) => post.image);

export const featuredPosts = posts.slice(0, 6);

export const getOwnerById = (id: string) =>
  spaOwners.find((owner) => owner.id === id);

export const getOwnerBySlug = (slug: string) =>
  spaOwners.find((owner) => owner.slug === slug);

export const getPostsByOwner = (ownerId: string) =>
  posts.filter((post) => post.ownerId === ownerId);

export const getPostById = (id: string) => posts.find((post) => post.id === id);

export const getCommentsByPost = (postId: string) =>
  comments.filter((comment) => comment.postId === postId);
