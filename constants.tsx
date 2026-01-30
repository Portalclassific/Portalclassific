
import React from 'react';
import { 
  ShoppingBag, 
  Stethoscope, 
  Utensils, 
  Scissors, 
  Car, 
  Smartphone, 
  GraduationCap, 
  Hammer, 
  Book, 
  Coffee,
  HeartPulse,
  Truck,
  Home,
  Tv,
  Camera,
  Music,
  Wine,
  IceCream,
  Gem,
  Key
} from 'lucide-react';

export const CATEGORIES = [
  { name: 'Supermercados', icon: <ShoppingBag size={20} /> },
  { name: 'Farmácias', icon: <HeartPulse size={20} /> },
  { name: 'Padarias', icon: <Coffee size={20} /> },
  { name: 'Restaurantes', icon: <Utensils size={20} /> },
  { name: 'Lanchonetes', icon: <Utensils size={20} /> },
  { name: 'Pizzarias', icon: <Utensils size={20} /> },
  { name: 'Açougue', icon: <ShoppingBag size={20} /> },
  { name: 'Hortifruti', icon: <ShoppingBag size={20} /> },
  { name: 'Loja de roupas', icon: <ShoppingBag size={20} /> },
  { name: 'Calçados', icon: <ShoppingBag size={20} /> },
  { name: 'Pet Shop', icon: <Stethoscope size={20} /> },
  { name: 'Clínica veterinária', icon: <HeartPulse size={20} /> },
  { name: 'Salão de beleza', icon: <Scissors size={20} /> },
  { name: 'Barbearia', icon: <Scissors size={20} /> },
  { name: 'Oficina mecânica', icon: <Car size={20} /> },
  { name: 'Auto peças', icon: <Car size={20} /> },
  { name: 'Material de construção', icon: <Hammer size={20} /> },
  { name: 'Eletrônicos', icon: <Smartphone size={20} /> },
  { name: 'Assistência técnica', icon: <Hammer size={20} /> },
  { name: 'Papelaria', icon: <Book size={20} /> },
  { name: 'Loja de celular', icon: <Smartphone size={20} /> },
  { name: 'Academias', icon: <HeartPulse size={20} /> },
  { name: 'Escolas / Cursos', icon: <GraduationCap size={20} /> },
  { name: 'Serviços gerais', icon: <Truck size={20} /> },
  { name: 'Móveis', icon: <Home size={20} /> },
  { name: 'Eletrodomésticos', icon: <Tv size={20} /> },
  { name: 'Fotografia', icon: <Camera size={20} /> },
  { name: 'Eventos', icon: <Music size={20} /> },
  { name: 'Adega', icon: <Wine size={20} /> },
  { name: 'Sorveteria', icon: <IceCream size={20} /> },
  { name: 'Joalheria', icon: <Gem size={20} /> },
  { name: 'Chaveiro', icon: <Key size={20} /> }
];

export const NEIGHBORHOODS = [
  'Centro', 'CIA 1', 'CIA 2', 'CIA Sul', 'Ponto Parada', 'Vida Nova', 
  'Pitanguinha', 'Pitanga de Palmares', 'Palmares', 'Cristo Rei', 
  'Góes Calmon', 'Ilha de São João', 'Mapele', 'Santa Rosa', 
  'Cova da Gia', 'Jardim Renatão', 'Jardim Eldorado', 'Santo Antônio', 
  'Recanto das Árvores', 'Km 30', 'Km 25', 'Km 20', 'Vila Canária', 
  'Parque Continental', 'Lagoa Azul'
];