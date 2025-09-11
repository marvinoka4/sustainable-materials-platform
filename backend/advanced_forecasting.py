#!/usr/bin/env python3
"""
Advanced Cost Forecasting Engine with EU Regulatory Compliance
Addresses the "valley of death" in sustainable material adoption
"""

import numpy as np
import pandas as pd
from datetime import datetime, timezone, timedelta
from dataclasses import dataclass
from typing import Dict, List, Optional, Tuple
import json

@dataclass
class RegulatoryEvent:
    """Regulatory event that impacts material costs"""
    name: str
    effective_date: datetime
    cost_multiplier: float
    affected_materials: List[str]
    description: str
    compliance_requirements: List[str]

@dataclass
class MarketFactor:
    """Market factor affecting material costs"""
    name: str
    impact_coefficient: float
    volatility: float
    trend_direction: str  # 'increasing', 'decreasing', 'stable'

class AdvancedForecastingEngine:
    """
    Advanced forecasting engine that models:
    1. EU regulatory compliance costs (PFAS ban, Textile Strategy)
    2. Supply chain volatility and MOQ optimization
    3. Market dynamics and demand fluctuations
    4. Regional supplier capacity constraints
    """
    
    def __init__(self):
        self.regulatory_events = self._initialize_regulatory_events()
        self.market_factors = self._initialize_market_factors()
        self.base_year = 2025
        
    def _initialize_regulatory_events(self) -> List[RegulatoryEvent]:
        """Initialize EU regulatory events affecting outdoor materials"""
        return [
            RegulatoryEvent(
                name="EU PFAS Ban 2027",
                effective_date=datetime(2027, 1, 1),
                cost_multiplier=1.15,  # 15% cost increase
                affected_materials=["polyester_pfas", "nylon_pfas", "membrane_pfas"],
                description="EU ban on PFAS chemicals in textiles",
                compliance_requirements=[
                    "PFAS-free certification required",
                    "Alternative chemistry development",
                    "Supply chain audit and verification",
                    "Product reformulation costs"
                ]
            ),
            RegulatoryEvent(
                name="EU Textile Strategy EPR",
                effective_date=datetime(2025, 7, 1),
                cost_multiplier=1.08,  # 8% compliance cost
                affected_materials=["all"],
                description="Extended Producer Responsibility for textiles",
                compliance_requirements=[
                    "Digital product passports",
                    "Take-back program establishment",
                    "Recycled content minimum 25%",
                    "EPR fee payments"
                ]
            ),
            RegulatoryEvent(
                name="Carbon Border Adjustment Mechanism",
                effective_date=datetime(2026, 1, 1),
                cost_multiplier=1.12,  # 12% import adjustment
                affected_materials=["imported_materials"],
                description="Carbon tax on imported textiles",
                compliance_requirements=[
                    "Carbon footprint verification",
                    "Supply chain emissions tracking",
                    "CBAM certificate purchase",
                    "Quarterly reporting"
                ]
            ),
            RegulatoryEvent(
                name="EU Ecodesign for Textiles",
                effective_date=datetime(2026, 7, 1),
                cost_multiplier=1.05,  # 5% design compliance cost
                affected_materials=["all"],
                description="Mandatory ecodesign requirements",
                compliance_requirements=[
                    "Durability testing certification",
                    "Repairability design requirements",
                    "Material disclosure mandates",
                    "Lifecycle assessment documentation"
                ]
            )
        ]
    
    def _initialize_market_factors(self) -> Dict[str, MarketFactor]:
        """Initialize market factors affecting costs"""
        return {
            "supply_chain_disruption": MarketFactor(
                name="Supply Chain Disruption Risk",
                impact_coefficient=0.15,
                volatility=0.25,
                trend_direction="increasing"
            ),
            "recycled_material_demand": MarketFactor(
                name="Recycled Material Demand Growth",
                impact_coefficient=0.12,
                volatility=0.18,
                trend_direction="increasing"
            ),
            "energy_costs": MarketFactor(
                name="Energy Cost Fluctuations",
                impact_coefficient=0.08,
                volatility=0.30,
                trend_direction="increasing"
            ),
            "labor_costs_latam": MarketFactor(
                name="LATAM Labor Cost Inflation",
                impact_coefficient=0.06,
                volatility=0.12,
                trend_direction="increasing"
            ),
            "technology_efficiency": MarketFactor(
                name="Recycling Technology Efficiency",
                impact_coefficient=-0.10,  # Negative = cost reduction
                volatility=0.08,
                trend_direction="decreasing"
            )
        }
    
    def forecast_material_costs(
        self, 
        material_id: str, 
        base_cost: float, 
        material_type: str,
        years: int = 10,
        scenario: str = "base",
        quantity_kg: int = 1000,
        supplier_region: str = "LATAM"
    ) -> Dict:
        """
        Generate advanced cost forecast with regulatory and market factors
        
        Args:
            material_id: Unique material identifier
            base_cost: Current cost per kg
            material_type: Type of material (cotton, polyester, blend)
            years: Forecast horizon (1-10 years)
            scenario: Economic scenario (optimistic, base, pessimistic, recession)
            quantity_kg: Order quantity for MOQ optimization
            supplier_region: Supplier region for regional factors
        """
        
        # Generate monthly forecast data
        months = years * 12
        forecast_data = []
        current_date = datetime.now()
        
        for month in range(months):
            forecast_date = current_date + timedelta(days=30 * month)
            year_offset = month / 12
            
            # Base trend (3% annual inflation)
            base_trend = base_cost * (1.03 ** year_offset)
            
            # Apply regulatory impacts
            regulatory_impact = self._calculate_regulatory_impact(
                forecast_date, material_type, base_trend
            )
            
            # Apply market factors
            market_impact = self._calculate_market_impact(
                year_offset, scenario, base_trend
            )
            
            # Apply MOQ optimization
            moq_impact = self._calculate_moq_impact(quantity_kg, base_trend)
            
            # Apply regional factors
            regional_impact = self._calculate_regional_impact(
                supplier_region, year_offset, base_trend
            )
            
            # Calculate final cost
            final_cost = base_trend + regulatory_impact + market_impact + moq_impact + regional_impact
            
            # Add volatility
            volatility = self._calculate_volatility(month, scenario)
            final_cost_with_volatility = final_cost * (1 + volatility)
            
            forecast_data.append({
                "date": forecast_date.isoformat(),
                "month": month + 1,
                "year": self.base_year + (month // 12),
                "base_cost": round(base_trend, 3),
                "regulatory_impact": round(regulatory_impact, 3),
                "market_impact": round(market_impact, 3),
                "moq_impact": round(moq_impact, 3),
                "regional_impact": round(regional_impact, 3),
                "final_cost": round(final_cost_with_volatility, 3),
                "confidence_lower": round(final_cost_with_volatility * 0.85, 3),
                "confidence_upper": round(final_cost_with_volatility * 1.15, 3)
            })
        
        # Generate compliance alerts
        compliance_alerts = self._generate_compliance_alerts(material_type, years)
        
        # Calculate cost savings opportunities
        savings_opportunities = self._calculate_savings_opportunities(
            material_type, base_cost, years
        )
        
        # Generate risk assessment
        risk_assessment = self._generate_risk_assessment(
            material_type, supplier_region, scenario
        )
        
        return {
            "material_id": material_id,
            "forecast_horizon_years": years,
            "scenario": scenario,
            "base_cost_per_kg": base_cost,
            "quantity_kg": quantity_kg,
            "supplier_region": supplier_region,
            "forecast_data": forecast_data,
            "compliance_alerts": compliance_alerts,
            "savings_opportunities": savings_opportunities,
            "risk_assessment": risk_assessment,
            "summary": {
                "current_cost": base_cost,
                "year_1_cost": forecast_data[11]["final_cost"] if len(forecast_data) > 11 else base_cost,
                "year_5_cost": forecast_data[59]["final_cost"] if len(forecast_data) > 59 else base_cost,
                "total_cost_increase_percent": round(
                    ((forecast_data[-1]["final_cost"] - base_cost) / base_cost) * 100, 1
                ) if forecast_data else 0,
                "regulatory_cost_impact_percent": round(
                    (sum(d["regulatory_impact"] for d in forecast_data) / len(forecast_data) / base_cost) * 100, 1
                ) if forecast_data else 0
            }
        }
    
    def _calculate_regulatory_impact(self, forecast_date: datetime, material_type: str, base_cost: float) -> float:
        """Calculate regulatory compliance cost impact"""
        total_impact = 0.0
        
        for event in self.regulatory_events:
            if forecast_date >= event.effective_date:
                # Check if material is affected
                if ("all" in event.affected_materials or 
                    material_type in event.affected_materials or
                    any(affected in material_type for affected in event.affected_materials)):
                    
                    # Calculate impact based on time since regulation
                    months_since = (forecast_date - event.effective_date).days / 30
                    
                    # Gradual implementation over 12 months
                    implementation_factor = min(1.0, months_since / 12)
                    
                    impact = base_cost * (event.cost_multiplier - 1) * implementation_factor
                    total_impact += impact
        
        return total_impact
    
    def _calculate_market_impact(self, year_offset: float, scenario: str, base_cost: float) -> float:
        """Calculate market factor impacts"""
        scenario_multipliers = {
            "optimistic": 0.7,    # 30% reduction in market pressures
            "base": 1.0,          # Normal market conditions
            "pessimistic": 1.4,   # 40% increase in market pressures
            "recession": 0.6      # 40% reduction due to demand destruction
        }
        
        multiplier = scenario_multipliers.get(scenario, 1.0)
        total_impact = 0.0
        
        for factor in self.market_factors.values():
            # Calculate trend impact
            if factor.trend_direction == "increasing":
                trend_impact = factor.impact_coefficient * year_offset
            elif factor.trend_direction == "decreasing":
                trend_impact = factor.impact_coefficient * year_offset
            else:  # stable
                trend_impact = 0
            
            # Apply scenario multiplier
            impact = base_cost * trend_impact * multiplier
            total_impact += impact
        
        return total_impact
    
    def _calculate_moq_impact(self, quantity_kg: int, base_cost: float) -> float:
        """Calculate MOQ optimization impact on costs"""
        # MOQ tiers and discounts
        moq_tiers = [
            (10000, -0.15),  # 15% discount for 10,000+ kg
            (5000, -0.10),   # 10% discount for 5,000+ kg
            (2000, -0.05),   # 5% discount for 2,000+ kg
            (1000, 0.00),    # No discount for 1,000+ kg
            (500, 0.05),     # 5% premium for 500+ kg
            (0, 0.15)        # 15% premium for <500 kg
        ]
        
        for min_qty, discount in moq_tiers:
            if quantity_kg >= min_qty:
                return base_cost * discount
        
        return base_cost * 0.15  # Default premium for very small orders
    
    def _calculate_regional_impact(self, region: str, year_offset: float, base_cost: float) -> float:
        """Calculate regional supplier factors"""
        regional_factors = {
            "LATAM": {
                "labor_inflation": 0.04,  # 4% annual
                "currency_volatility": 0.08,
                "logistics_efficiency": -0.02  # Improving
            },
            "Asia": {
                "labor_inflation": 0.06,
                "currency_volatility": 0.12,
                "logistics_efficiency": -0.01
            },
            "Europe": {
                "labor_inflation": 0.03,
                "currency_volatility": 0.04,
                "logistics_efficiency": -0.03
            }
        }
        
        factors = regional_factors.get(region, regional_factors["LATAM"])
        
        total_impact = 0.0
        for factor_name, factor_value in factors.items():
            impact = base_cost * factor_value * year_offset
            total_impact += impact
        
        return total_impact
    
    def _calculate_volatility(self, month: int, scenario: str) -> float:
        """Calculate price volatility based on scenario"""
        base_volatility = {
            "optimistic": 0.05,
            "base": 0.10,
            "pessimistic": 0.20,
            "recession": 0.25
        }
        
        volatility = base_volatility.get(scenario, 0.10)
        
        # Add seasonal variation
        seasonal_factor = 0.02 * np.sin(2 * np.pi * month / 12)
        
        # Add random component
        random_factor = np.random.normal(0, volatility / 3)
        
        return seasonal_factor + random_factor
    
    def _generate_compliance_alerts(self, material_type: str, years: int) -> List[Dict]:
        """Generate proactive compliance alerts"""
        alerts = []
        current_date = datetime.now()
        
        for event in self.regulatory_events:
            years_until = (event.effective_date - current_date).days / 365.25
            
            if 0 <= years_until <= years:
                # Check if material is affected
                if ("all" in event.affected_materials or 
                    material_type in event.affected_materials or
                    any(affected in material_type for affected in event.affected_materials)):
                    
                    severity = "high" if years_until <= 1 else "medium" if years_until <= 2 else "low"
                    
                    alerts.append({
                        "regulation": event.name,
                        "effective_date": event.effective_date.isoformat(),
                        "years_until_effective": round(years_until, 1),
                        "cost_impact_percent": round((event.cost_multiplier - 1) * 100, 1),
                        "severity": severity,
                        "description": event.description,
                        "compliance_requirements": event.compliance_requirements,
                        "recommended_actions": self._get_compliance_actions(event.name, material_type)
                    })
        
        return sorted(alerts, key=lambda x: x["years_until_effective"])
    
    def _get_compliance_actions(self, regulation_name: str, material_type: str) -> List[str]:
        """Get specific compliance actions for regulations"""
        actions = {
            "EU PFAS Ban 2027": [
                "Audit current materials for PFAS content",
                "Identify PFAS-free alternatives immediately",
                "Establish supplier verification processes",
                "Invest in alternative chemistry R&D",
                "Update product specifications and testing"
            ],
            "EU Textile Strategy EPR": [
                "Implement digital product passport system",
                "Establish take-back program infrastructure",
                "Increase recycled content to 25%+ minimum",
                "Register for EPR scheme participation",
                "Develop circular design guidelines"
            ],
            "Carbon Border Adjustment Mechanism": [
                "Calculate and verify carbon footprints",
                "Implement supply chain emissions tracking",
                "Consider nearshoring to reduce CBAM impact",
                "Invest in supplier decarbonization programs",
                "Establish carbon accounting systems"
            ]
        }
        
        return actions.get(regulation_name, ["Consult regulatory compliance expert"])
    
    def _calculate_savings_opportunities(self, material_type: str, base_cost: float, years: int) -> List[Dict]:
        """Calculate potential cost savings opportunities"""
        opportunities = []
        
        # Volume optimization
        opportunities.append({
            "opportunity": "Volume Optimization",
            "description": "Increase order quantities to achieve better MOQ pricing",
            "potential_savings_percent": 10,
            "potential_savings_per_kg": round(base_cost * 0.10, 2),
            "implementation_timeline": "Immediate",
            "requirements": ["Inventory management optimization", "Demand forecasting improvement"]
        })
        
        # Regional sourcing
        opportunities.append({
            "opportunity": "LATAM Regional Sourcing",
            "description": "Source from LATAM suppliers to reduce logistics costs and CBAM impact",
            "potential_savings_percent": 8,
            "potential_savings_per_kg": round(base_cost * 0.08, 2),
            "implementation_timeline": "3-6 months",
            "requirements": ["Supplier qualification", "Quality assurance setup", "Logistics optimization"]
        })
        
        # Technology adoption
        if "recycled" in material_type:
            opportunities.append({
                "opportunity": "Advanced Recycling Technology",
                "description": "Partner with suppliers using latest recycling technology",
                "potential_savings_percent": 15,
                "potential_savings_per_kg": round(base_cost * 0.15, 2),
                "implementation_timeline": "12-18 months",
                "requirements": ["Technology partner identification", "Quality validation", "Scale-up investment"]
            })
        
        return opportunities
    
    def _generate_risk_assessment(self, material_type: str, supplier_region: str, scenario: str) -> Dict:
        """Generate comprehensive risk assessment"""
        
        # Calculate risk scores (0-100, higher = more risk)
        regulatory_risk = 30 if "polyester" in material_type else 20
        supply_chain_risk = 25 if supplier_region == "Asia" else 15
        market_risk = {"optimistic": 10, "base": 25, "pessimistic": 45, "recession": 60}.get(scenario, 25)
        
        overall_risk = (regulatory_risk + supply_chain_risk + market_risk) / 3
        
        # Risk level classification
        if overall_risk < 20:
            risk_level = "Low"
        elif overall_risk < 40:
            risk_level = "Medium"
        elif overall_risk < 60:
            risk_level = "High"
        else:
            risk_level = "Critical"
        
        return {
            "overall_risk_score": round(overall_risk, 1),
            "risk_level": risk_level,
            "risk_breakdown": {
                "regulatory_risk": regulatory_risk,
                "supply_chain_risk": supply_chain_risk,
                "market_risk": market_risk
            },
            "key_risk_factors": [
                "EU regulatory changes affecting material compliance",
                "Supply chain disruption in key regions",
                "Market volatility in recycled material pricing",
                "Currency fluctuations in supplier regions"
            ],
            "mitigation_strategies": [
                "Diversify supplier base across multiple regions",
                "Establish strategic inventory buffers",
                "Implement early warning systems for regulatory changes",
                "Develop alternative material specifications",
                "Create flexible sourcing agreements"
            ]
        }

# Example usage and testing
if __name__ == "__main__":
    engine = AdvancedForecastingEngine()
    
    # Test forecast for recycled cotton
    forecast = engine.forecast_material_costs(
        material_id="recycled_cotton_outdoor_premium",
        base_cost=3.85,
        material_type="recycled_cotton",
        years=5,
        scenario="base",
        quantity_kg=2000,
        supplier_region="LATAM"
    )
    
    print("🔮 Advanced Forecasting Engine Test")
    print("=" * 50)
    print(f"Material: {forecast['material_id']}")
    print(f"Current cost: ${forecast['base_cost_per_kg']}/kg")
    print(f"5-year cost: ${forecast['summary']['year_5_cost']}/kg")
    print(f"Total increase: {forecast['summary']['total_cost_increase_percent']}%")
    print(f"Regulatory impact: {forecast['summary']['regulatory_cost_impact_percent']}%")
    print(f"Compliance alerts: {len(forecast['compliance_alerts'])}")
    print(f"Savings opportunities: {len(forecast['savings_opportunities'])}")
    print(f"Risk level: {forecast['risk_assessment']['risk_level']}")
    print("✅ Advanced forecasting engine ready!")