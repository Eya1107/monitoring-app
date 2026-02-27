import React from 'react';
import Dashboard4G from './Dashboard4G';

// Pour le moment, on réutilise le même composant
// Plus tard, on pourra le personnaliser avec des métriques spécifiques 5G
const Dashboard5G = () => {
  return <Dashboard4G />;
};

export default Dashboard5G;