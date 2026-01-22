
// Added React import to fix "Cannot find namespace 'React'" error.
import React from 'react';

export interface AgentMessage {
  id: string;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
  action: string;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
  accent?: string;
}

export interface UseCaseProps {
  title: string;
  description: string;
  image: string;
}