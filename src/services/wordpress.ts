/**
 * WordPress API service
 * This file contains functions to interact with the WordPress REST API
 */
// Base URL for your WordPress site - replace with your actual WordPress URL
const API_URL = 'https://www.africacenterhk.com/wp-json/wp/v2';
// Types
export interface Post {
  id: number;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  date: string;
  slug: string;
  featured_media: number;
  _embedded?: {
    'wp:featuredmedia'?: {
      source_url: string;
    }[];
  };
}
export interface Page {
  id: number;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  slug: string;
}
export interface Menu {
  id: number;
  name: string;
  items: MenuItem[];
}
export interface MenuItem {
  id: number;
  title: string;
  url: string;
  children?: MenuItem[];
}
// Fetch posts with optional parameters
export async function getPosts(page = 1, perPage = 10, embed = true): Promise<Post[]> {
  try {
    const embedParam = embed ? '&_embed' : '';
    const response = await fetch(`${API_URL}/posts?page=${page}&per_page=${perPage}${embedParam}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}
// Fetch a single post by slug
export async function getPostBySlug(slug: string, embed = true): Promise<Post | null> {
  try {
    const embedParam = embed ? '&_embed' : '';
    const response = await fetch(`${API_URL}/posts?slug=${slug}${embedParam}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const posts = await response.json();
    return posts.length > 0 ? posts[0] : null;
  } catch (error) {
    console.error(`Error fetching post with slug ${slug}:`, error);
    return null;
  }
}
// Fetch pages with optional parameters
export async function getPages(page = 1, perPage = 10): Promise<Page[]> {
  try {
    const response = await fetch(`${API_URL}/pages?page=${page}&per_page=${perPage}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching pages:', error);
    return [];
  }
}
// Fetch a single page by slug
export async function getPageBySlug(slug: string): Promise<Page | null> {
  try {
    const response = await fetch(`${API_URL}/pages?slug=${slug}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const pages = await response.json();
    return pages.length > 0 ? pages[0] : null;
  } catch (error) {
    console.error(`Error fetching page with slug ${slug}:`, error);
    return null;
  }
}
// Note: WordPress doesn't have a built-in API for menus
// This is a placeholder - you'll need to use a plugin like WP API Menus
// or create a custom endpoint in your WordPress site
export async function getMenuByName(name: string): Promise<Menu | null> {
  try {
    // This endpoint would be provided by a plugin like WP API Menus
    const response = await fetch(`${API_URL}/menus/v1/menus/${name}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error fetching menu ${name}:`, error);
    return null;
  }
}