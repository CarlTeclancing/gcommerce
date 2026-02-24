export type UserRole = "user" | "spa_owner" | "admin";

export type SpaOwner = {
  id: string;
  name: string;
  slug: string;
  location: string;
  bio: string;
  services: string[];
  avatar: string;
  cover: string;
  whatsapp: string;
  isWhatsAppEnabled: boolean;
  isVisible: boolean;
  rating: number;
  reviews: number;
};

export type Post = {
  id: string;
  ownerId: string;
  title: string;
  caption: string;
  tags: string[];
  image: string;
  likes: number;
  comments: number;
  createdAt: string;
};

export type Comment = {
  id: string;
  postId: string;
  user: string;
  message: string;
  createdAt: string;
};

export type PlatformSettings = {
  brandName: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  logoText: string;
  splashHeadline: string;
  splashSubheadline: string;
};
