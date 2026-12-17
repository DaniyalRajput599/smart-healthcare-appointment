import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface StepItem {
  title: string;
  description?: string;
}

export interface StepperProps {
  steps: StepItem[];
  currentStep: number;
  onStepClick?: (stepIndex: number) => void;
  className?: string;
}

export const Stepper: React.FC<StepperProps> = ({
  steps,
  currentStep,
  onStepClick,
  className = '',
}) => {
  return (
    <div className={cn('w-full py-4', className)}>
      <div className="flex items-center justify-between relative">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isUpcoming = index > currentStep;
          const isClickable = isCompleted && !!onStepClick;

          return (
            <React.Fragment key={step.title}>
              {/* Step item */}
              <div
                onClick={() => isClickable && onStepClick(index)}
                className={cn(
                  'flex flex-col items-center relative z-10 text-center select-none',
                  isClickable && 'cursor-pointer group'
                )}
              >
                <div
                  className={cn(
                    'h-9 w-9 rounded-full flex items-center justify-center font-heading text-xs font-bold transition-all duration-300 border-2',
                    isCompleted && 'bg-primary border-primary text-primary-foreground shadow-sm',
                    isCurrent && 'bg-card border-primary text-primary ring-4 ring-primary/20 scale-105',
                    isUpcoming && 'bg-card border-border text-muted-foreground'
                  )}
                >
                  {isCompleted ? <Check className="h-4 w-4 stroke-[3]" /> : index + 1}
                </div>
                <div className="mt-2 hidden sm:block">
                  <span
                    className={cn(
                      'text-xs font-semibold block leading-tight',
                      isCurrent && 'text-primary font-bold',
                      isCompleted && 'text-foreground',
                      isUpcoming && 'text-muted-foreground'
                    )}
                  >
                    {step.title}
                  </span>
                  {step.description && (
                    <span className="text-[10px] text-muted-foreground hidden md:block mt-0.5">
                      {step.description}
                    </span>
                  )}
                </div>
              </div>

              {/* Connecting line */}
              {index < steps.length - 1 && (
                <div className="flex-1 h-0.5 mx-2 bg-border relative overflow-hidden -mt-6 sm:-mt-5">
                  <div
                    className={cn(
                      'h-full bg-primary transition-all duration-300',
                      index < currentStep ? 'w-full' : 'w-0'
                    )}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
