import React from 'react';
import { Brain, Info, AlertCircle, CheckCircle } from 'lucide-react';

const AIResponseBox = ({ variant = 'info', title, children, className = '' }) => {
  const variants = {
    info: {
      icon: Info,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      iconColor: 'text-blue-600',
      titleColor: 'text-blue-900'
    },
    searchResult: {
      icon: Brain,
      bgColor: 'bg-accent/5',
      borderColor: 'border-accent/20',
      iconColor: 'text-accent',
      titleColor: 'text-primary'
    },
    error: {
      icon: AlertCircle,
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      iconColor: 'text-red-600',
      titleColor: 'text-red-900'
    },
    success: {
      icon: CheckCircle,
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      iconColor: 'text-green-600',
      titleColor: 'text-green-900'
    }
  };

  const config = variants[variant];
  const Icon = config.icon;

  return (
    <div className={`
      ${config.bgColor} 
      ${config.borderColor} 
      border rounded-lg p-md 
      ${className}
    `}>
      <div className="flex items-start gap-3">
        <Icon className={`h-5 w-5 ${config.iconColor} mt-0.5 flex-shrink-0`} />
        <div className="flex-1">
          {title && (
            <h4 className={`font-medium ${config.titleColor} mb-1`}>
              {title}
            </h4>
          )}
          <div className="text-text-primary">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIResponseBox;