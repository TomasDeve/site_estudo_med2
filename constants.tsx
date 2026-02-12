import { Activity, Heart, Brain, Users, Clock, ShieldCheck } from 'lucide-react';
import { NavItem, ServiceItem, TestimonialItem, FaqItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#home' },
  { label: 'Sobre', href: '#about' },
  { label: 'Especialidades', href: '#services' },
  { label: 'Depoimentos', href: '#testimonials' },
  { label: 'Contato', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: 'Check-up Executivo',
    description: 'Avaliação completa da saúde com exames laboratoriais e de imagem em um único dia, focado na prevenção.',
    icon: Activity,
  },
  {
    id: 2,
    title: 'Cardiologia Preventiva',
    description: 'Monitoramento avançado da saúde cardiovascular para garantir longevidade e vitalidade.',
    icon: Heart,
  },
  {
    id: 3,
    title: 'Saúde Mental & Bem-estar',
    description: 'Abordagem integrativa para controle do estresse, ansiedade e melhoria da qualidade do sono.',
    icon: Brain,
  },
  {
    id: 4,
    title: 'Medicina do Estilo de Vida',
    description: 'Planejamento personalizado de nutrição e exercícios para otimização metabólica.',
    icon: Users,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: 'Mariana Souza',
    role: 'Empresária',
    content: 'O atendimento do Dr. Ricardo é diferenciado. Ele realmente ouve o paciente e busca a causa raiz dos problemas. Minha saúde transformou-se em 3 meses.',
    rating: 5,
    avatar: 'https://picsum.photos/100/100?random=1'
  },
  {
    id: 2,
    name: 'Carlos Mendes',
    role: 'Engenheiro',
    content: 'Excelente profissional e estrutura impecável. O check-up executivo foi muito prático e detalhado. Recomendo para quem valoriza seu tempo e saúde.',
    rating: 5,
    avatar: 'https://picsum.photos/100/100?random=2'
  },
  {
    id: 3,
    name: 'Fernanda Lima',
    role: 'Advogada',
    content: 'Encontrei no Dr. Ricardo a confiança que procurava. A abordagem integrativa fez toda a diferença no meu tratamento de ansiedade.',
    rating: 5,
    avatar: 'https://picsum.photos/100/100?random=3'
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 1,
    question: 'Vocês aceitam planos de saúde?',
    answer: 'Trabalhamos com sistema de reembolso. Emitimos toda a documentação necessária para que você solicite o ressarcimento junto ao seu convênio.',
  },
  {
    id: 2,
    question: 'Como agendar uma consulta?',
    answer: 'Você pode agendar diretamente pelo WhatsApp clicando no botão do site, ou preenchendo o formulário de contato abaixo.',
  },
  {
    id: 3,
    question: 'Qual o tempo médio de duração da consulta?',
    answer: 'A primeira consulta tem duração média de 1h30min, para uma avaliação completa e detalhada do seu histórico e objetivos.',
  },
];