import { StaticImageData } from 'next/image';

export interface CardProps {
  title: string
  image: string
}

export interface ButtonProps {
  label: string
  onClick: () => void
}

export interface PropertyProps{
    id:      number;
    name:     string;
    address:  Address;
    rating:   number;
    category: string[];
    price:    number;
    offers:   Offers;
    image:    StaticImageData;
    discount: string;
}

export interface Address {
    state:   string;
    city:    string;
    country: string;
}

export interface Offers {
    bed:       string;
    shower:    string;
    occupants: string;
    host?: string;
}

export interface PillProps {
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

export type Property = {
  id: string | number;
  title: string;
  location: string;
  price: number;
  rating: number;
  image: string;
};