
// Fix: Added React import to provide access to React.ReactNode namespace
import React from 'react';

export interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface Country {
  name: string;
  flagUrl: string;
}

export interface Service {
  title: string;
  image: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  twitter?: string;
  instagram?: string;
  telegram?: string;
}