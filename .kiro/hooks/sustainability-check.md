# Sustainability Impact Check Hook

## Trigger
When any component file is saved in the frontend/src/components directory

## Action
Automatically review the component for:
1. Environmental impact messaging
2. Sustainability metric displays
3. Green color scheme compliance
4. Accessibility features
5. Performance optimizations

## Implementation
```javascript
// Hook to validate sustainability focus in components
const validateSustainabilityFocus = (componentCode) => {
  const checks = {
    hasEnvironmentalMetrics: /co2|carbon|water|energy|sustainability/i.test(componentCode),
    hasGreenTheming: /green-|emerald-|eco-/i.test(componentCode),
    hasAccessibility: /aria-|role=|alt=/i.test(componentCode),
    hasPerformanceOptimization: /useMemo|useCallback|React\.memo/i.test(componentCode)
  };
  
  return checks;
};
```

## Expected Outcome
Ensures all UI components maintain focus on sustainability messaging and environmental impact visualization while following performance best practices.