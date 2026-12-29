import sallyCart from '@/assets/projects/sally-cart.jpg';
import sallyClub from '@/assets/projects/sally-club.jpg';
import sallyProduct from '@/assets/projects/sally-product.jpg';
import type { CaseStudy } from './cases';

export const sallyDress: CaseStudy = {
  slug: 'sally-dress',
  updated: '2026-11-15',
  weeks: [
    { id: 'first-shop', label: 'Oct 8–11: First shop' },
    { id: 'design', label: "Oct 19–20: The client’s design" },
    { id: 'migration', label: 'Oct 27–31: Data & payments' },
    { id: 'opening', label: 'November: Opening' },
  ],
  entries: [
    {
      date: 'Oct 8',
      weekId: 'first-shop',
      title: 'A storefront and a panel',
      text: 'The first commit already had both sides: the shop customers see and the admin panel the owner uses.',
    },
    {
      date: 'Oct 11',
      title: 'Paying the way Peru pays',
      text: 'Checkout with Yape and Plin, the two mobile wallets people use there, and shipping rates shown before paying. The same day, the panel got roles for a team: admin and editor.',
      image: {
        src: sallyCart,
        alt: 'Sally Dress cart open over a product page, with a bar showing how much is left for free shipping',
        caption: 'The cart today: size, free-shipping bar and matching pieces',
      },
    },
    {
      date: 'Oct 19',
      weekId: 'design',
      title: "The client’s design takes over",
      text: 'The owner brought her final design and the shop was rebuilt around it, phones first: home, menu, product page, cart, checkout, favourites and order tracking.',
      image: {
        src: sallyProduct,
        alt: 'Sally Dress product page: four photos of a pink dress next to its colours, sizes and buy buttons',
        caption: 'Product page: stock per size, with sold-out ones struck through',
      },
    },
    {
      date: 'Oct 19',
      title: 'The complaints book the law asks for',
      text: 'Shops in Peru must offer a Libro de Reclamaciones. Customers fill it in on the site, and the owner reads and answers each entry from the panel.',
    },
    {
      date: 'Oct 20',
      title: 'An assistant that knows the catalog',
      text: 'The AI assistant answers with the real catalog, the sizes in stock and the shipping rates, and recommends pieces to add to the cart from the chat. It has usage limits, and hands over to WhatsApp when it cannot answer.',
    },
    {
      date: 'Oct 20',
      title: 'Ready for Google before opening',
      text: 'Structured data, share images and lighter photos: 16 MB instead of 67. Renamed pieces redirect to their new address, and only the real domain can be indexed.',
    },
    {
      date: 'Oct 27',
      weekId: 'migration',
      title: 'Club Sally',
      text: 'A free loyalty club with points, levels and a welcome gift. The owner edits the rules in the panel, and points only count once an order is delivered.',
      image: {
        src: sallyClub,
        alt: 'Club Sally page: a wine-coloured membership card with a 10% welcome discount',
        caption: 'The membership card',
      },
    },
    {
      date: 'Oct 28',
      title: 'Bringing the history, not the permissions',
      text: 'Orders and customers moved from WooCommerce to Supabase. Nobody was signed up for marketing along the way, as the Peruvian data law requires, and no card data was brought over.',
    },
    {
      date: 'Oct 31',
      title: 'Cards, without touching the card',
      text: "Card payments go through Izipay’s own form, so card numbers never reach the shop. A card order only counts as paid when Izipay confirms its exact total.",
    },
    {
      date: 'Nov 11',
      weekId: 'opening',
      title: 'A countdown before opening',
      text: 'The domain moved to the new shop, which stayed closed behind a 24-hour countdown. Search engines were told to come back later, while the team kept working inside with a pass.',
    },
    {
      date: 'Nov 15',
      title: 'Reminders that know when to stop',
      text: 'I wrote three emails for a cart left behind, only for customers who agreed to them. They are built to stop with the first purchase, never go out at night, and change if the dress sells out.',
    },
  ],
};
