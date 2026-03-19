import React from 'react';
import { Users, ShieldCheck, Factory, Award, TrendingUp, Globe } from 'lucide-react'

export const IconComponent = ({ name, className }) => {
  const icons = { Users, ShieldCheck, Factory, Award, TrendingUp, Globe };
  const Icon = icons[name] || Award;
  return <Icon className={className} />;
};

export default IconComponent