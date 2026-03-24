import React from 'react';

export default function Button({ 
  className = "", 
  hasIconEnd = false, 
  hasIconStart = false, 
  iconEnd = null, 
  iconStart = null, 
  label = "Button", 
  size = "Medium", 
  state = "Default", 
  variant = "Primary",
  isLoading = false,
  ...props
}) {
  const isDisabled = state === "Disabled" || isLoading;
  const isNeutralAndDefault = variant === "Neutral" && state === "Default";
  const isNeutralAndDefaultAndMedium = variant === "Neutral" && state === "Default" && size === "Medium";
  const isNeutralAndDefaultAndSmall = variant === "Neutral" && state === "Default" && size === "Small";
  const isNeutralAndHover = variant === "Neutral" && state === "Hover";
  const isNeutralAndHoverAndMedium = variant === "Neutral" && state === "Hover" && size === "Medium";
  const isNeutralAndHoverAndSmall = variant === "Neutral" && state === "Hover" && size === "Small";
  const isPrimaryAndDefaultAndSmall = variant === "Primary" && state === "Default" && size === "Small";
  const isPrimaryAndHoverAndMedium = variant === "Primary" && state === "Hover" && size === "Medium";
  const isPrimaryAndHoverAndSmall = variant === "Primary" && state === "Hover" && size === "Small";
  const isPrimaryAndIsDefaultOrHover = variant === "Primary" && ["Default", "Hover"].includes(state);
  const isSubtleAndDefaultAndMedium = variant === "Subtle" && state === "Default" && size === "Medium";
  const isSubtleAndDefaultAndSmall = variant === "Subtle" && state === "Default" && size === "Small";
  const isSubtleAndHover = variant === "Subtle" && state === "Hover";
  const isSubtleAndHoverAndMedium = variant === "Subtle" && state === "Hover" && size === "Medium";
  const isSubtleAndHoverAndSmall = variant === "Subtle" && state === "Hover" && size === "Small";

  // Replaced local URLs from Figma with placeholders so the icons render correctly
  const imgStar = "https://www.svgrepo.com/show/528612/star.svg";
  const imgX = "https://www.svgrepo.com/show/528802/x.svg";

  const spinnerColor = isPrimaryAndIsDefaultOrHover ? "text-white" : "text-[#1e1e1e]";

  return (
    <button 
      className={`content-stretch flex gap-[var(--sds-size-space-200,8px)] items-center justify-center overflow-clip relative rounded-[var(--sds-size-radius-200,8px)] transition-all ${
        isDisabled ? "cursor-not-allowed " : "cursor-pointer active:scale-95 "
      } ${
        isSubtleAndHoverAndSmall ? "border-[length:var(--sds-size-stroke-border,1px)] border-[var(--sds-color-border-default-default,#d9d9d9)] border-solid p-[var(--sds-size-space-200,8px)]" : 
        isSubtleAndDefaultAndSmall ? "p-[var(--sds-size-space-200,8px)]" : 
        isNeutralAndHoverAndSmall ? "bg-[var(--sds-color-background-neutral-tertiary-hover,#cdcdcd)] border-[length:var(--sds-size-stroke-border,1px)] border-[var(--sds-color-border-neutral-secondary,#767676)] border-solid p-[var(--sds-size-space-200,8px)]" : 
        isNeutralAndDefaultAndSmall ? "bg-[var(--sds-color-background-neutral-tertiary,#e3e3e3)] border-[length:var(--sds-size-stroke-border,1px)] border-[var(--sds-color-border-neutral-secondary,#767676)] border-solid p-[var(--sds-size-space-200,8px)]" : 
        state === "Disabled" && size === "Small" ? "bg-[var(--sds-color-background-disabled-default,#d9d9d9)] border-[length:var(--sds-size-stroke-border,1px)] border-[var(--sds-color-border-disabled-default,#b3b3b3)] border-solid p-[var(--sds-size-space-200,8px)]" : 
        isPrimaryAndHoverAndSmall ? "bg-[var(--sds-color-background-brand-hover,#1e1e1e)] border-[length:var(--sds-size-stroke-border,1px)] border-[var(--sds-color-border-brand-default,#2c2c2c)] border-solid p-[var(--sds-size-space-200,8px)]" : 
        isPrimaryAndDefaultAndSmall ? "bg-[var(--sds-color-background-brand-default,#2c2c2c)] border-[length:var(--sds-size-stroke-border,1px)] border-[var(--sds-color-border-brand-default,#2c2c2c)] border-solid p-[var(--sds-size-space-200,8px)]" : 
        isSubtleAndHoverAndMedium ? "border-[length:var(--sds-size-stroke-border,1px)] border-[var(--sds-color-border-default-default,#d9d9d9)] border-solid p-[var(--sds-size-space-300,12px)]" : 
        isSubtleAndDefaultAndMedium ? "p-[var(--sds-size-space-300,12px)]" : 
        isNeutralAndHoverAndMedium ? "bg-[var(--sds-color-background-neutral-tertiary-hover,#cdcdcd)] border-[length:var(--sds-size-stroke-border,1px)] border-[var(--sds-color-border-neutral-secondary,#767676)] border-solid p-[var(--sds-size-space-300,12px)]" : 
        isNeutralAndDefaultAndMedium ? "bg-[var(--sds-color-background-neutral-tertiary,#e3e3e3)] border-[length:var(--sds-size-stroke-border,1px)] border-[var(--sds-color-border-neutral-secondary,#767676)] border-solid p-[var(--sds-size-space-300,12px)]" : 
        state === "Disabled" && size === "Medium" ? "bg-[var(--sds-color-background-disabled-default,#d9d9d9)] border-[length:var(--sds-size-stroke-border,1px)] border-[var(--sds-color-border-disabled-default,#b3b3b3)] border-solid p-[var(--sds-size-space-300,12px)]" : 
        isPrimaryAndHoverAndMedium ? "bg-[var(--sds-color-background-brand-hover,#1e1e1e)] border-[length:var(--sds-size-stroke-border,1px)] border-[var(--sds-color-border-brand-default,#2c2c2c)] border-solid p-[var(--sds-size-space-300,12px)]" : 
        "bg-[var(--sds-color-background-brand-default,#2c2c2c)] border-[length:var(--sds-size-stroke-border,1px)] border-[var(--sds-color-border-brand-default,#2c2c2c)] border-solid p-[var(--sds-size-space-300,12px)]"
      } ${isLoading ? 'opacity-90' : ''} ${className}`}
      disabled={isDisabled}
      {...props}
    >
      {isLoading ? (
        <div className="overflow-clip relative shrink-0 size-[16px] flex items-center justify-center">
          <svg className={`animate-spin h-3.5 w-3.5 ${spinnerColor}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      ) : hasIconStart ? (
        iconStart || (
          <div className="overflow-clip relative shrink-0 size-[16px] flex items-center justify-center">
             <img alt="" className="block max-w-[12px] size-full" style={{ filter: isPrimaryAndIsDefaultOrHover ? 'invert(1)' : 'none' }} src={imgStar} />
          </div>
        )
      ) : null}
      
      <p className={`font-[family-name:var(--sds-typography-body-font-family,'Inter:Regular',sans-serif)] font-[var(--sds-typography-body-font-weight-regular,400)] leading-none not-italic relative shrink-0 text-[length:var(--sds-typography-body-size-medium,16px)] whitespace-nowrap ${
        isDisabled ? "text-[color:var(--sds-color-text-disabled-on-disabled,#b3b3b3)]" :
        isPrimaryAndIsDefaultOrHover ? "text-[color:var(--sds-color-text-brand-on-brand,#f5f5f5)]" :
        isSubtleAndDefaultAndMedium ? "text-[color:var(--sds-color-text-neutral-default,#303030)]" :
        "text-[color:var(--sds-color-text-default-default,#1e1e1e)]"
      }`}>
        {label}
      </p>

      {!isLoading && hasIconEnd && (
        iconEnd || (
          <div className="overflow-clip relative shrink-0 size-[16px] flex items-center justify-center">
             <img alt="" className="block max-w-[12px] size-full" style={{ filter: isPrimaryAndIsDefaultOrHover ? 'invert(1)' : 'none' }} src={imgX} />
          </div>
        )
      )}
    </button>
  );
}
