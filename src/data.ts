export interface KitComponent {
  id: string;
  name: string;
  code: string;
  description: string;
  features: string[];
}

export interface TimelineStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface SpecComparison {
  metric: string;
  diesel: string;
  evk: string;
  isEVKBetter: boolean;
}

export const BRAND_COLORS = {
  chameleonGray: '#666a66',
  pastelBlack: '#1d1d1b',
  sapphire: '#0F52BA',
  camouflageBlue: '#264D87',
  singleBlue: '#283A54',
};

export const KIT_PARTS: KitComponent[] = [
  {
    id: 'motor',
    name: 'Electric Motor',
    code: 'MOTOR',
    description: 'High-efficiency permanent magnet synchronous motor designed specifically for heavy-duty ground support towing with extreme reliability under continuous operation.',
    features: [
      'High efficiency (>94% system efficiency across operation range).',
      'Proven reliability with maintenance-free brushless architecture.',
      'Constructed with aerospace-grade thermal insulation and structural casings.'
    ],
  },
  {
    id: 'inverter',
    name: 'Inverter / Controller',
    code: 'INV',
    description: 'Advanced solid-state power electronics command module that controls motor torque and power distribution with microsecond response times.',
    features: [
      'Smooth power delivery for precise, jerk-free tug maneuvering.',
      'Advanced diagnostics with high-speed CAN bus communication.',
      'Active thermal management and high-voltage isolation protections.'
    ],
  },
  {
    id: 'battery',
    name: 'Battery System',
    code: 'BATT',
    description: 'High energy density, custom-dimensioned high-voltage lithium battery packs engineered to safely fit in the tractor engine bay and distribute traction weight.',
    features: [
      'High energy density utilizing automotive-grade lithium-ion chemistry.',
      'Long cycle life designed to exceed 10+ years of active tarmac operation.',
      'Robust safety features, fully monitored by integrated Battery Management System (BMS).'
    ],
  },
  {
    id: 'charging',
    name: 'Charging System',
    code: 'CHRG',
    description: 'Ruggedized, weatherproof industrial charging interface designed for fast turnaround times in all extreme weather airport conditions.',
    features: [
      'Level 2 charging support for convenient overnight or intermediate top-ups.',
      'CCS Fast Charging support (if applicable) for ultra-rapid power replenishment.',
      'Robust ingress protection (IP67) with automatic physical lock connection.'
    ],
  },
  {
    id: 'harness',
    name: 'Wiring Harness',
    code: 'HARN',
    description: 'Complete high-voltage and low-voltage electrical connection grid designed as a drop-in replacement with complete plug-and-play architecture.',
    features: [
      'Plug-and-play design engineered to match existing legacy frame routing.',
      'Clearly labeled connectors with double-insulated shielding to prevent any abrasion.',
      'Built-in safety orange high-voltage protective sleeves for visual hazard identification.'
    ],
  },
  {
    id: 'telemetry',
    name: 'Telemetry System',
    code: 'TEL',
    description: 'Cloud-connected diagnostic hardware tracking vehicle parameters in real-time to allow airport managers to optimize fleet routes and health.',
    features: [
      'Remote monitoring of fleet metrics (battery SoC, temperature, and cycles).',
      'Real-time predictive diagnostics to schedule preventative maintenance.',
      'Integrated GPS tracking for real-time asset localization and ground route analysis.'
    ],
  },
];

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    number: '01',
    title: 'Decommissioning & Diagnosis',
    subtitle: 'Chassis Preparation',
    description: 'The legacy diesel or gasoline engine, exhaust system, fuel tank, and all hazardous mechanical fluids are completely removed. The tractor chassis is thoroughly inspected, cleaned, and structurally certified.',
  },
  {
    number: '02',
    title: 'Structural Adaptations',
    subtitle: 'Custom Laser-Cut Mounts',
    description: 'Custom-engineered, high-strength laser-cut steel adapter plates and mounting brackets are bolted directly onto the original chassis mounting points, requiring no welding or structural alteration.',
  },
  {
    number: '03',
    title: 'Powertrain Integration (PTM)',
    subtitle: 'Motor & Transmission Mating',
    description: 'The 55 kW nominal power module is mounted and mated to the existing manual or automatic transmission. Drive shaft alignment is mathematically verified, and liquid cooling lines are secured.',
  },
  {
    number: '04',
    title: 'Energy Storage Assembly (HVBP)',
    subtitle: 'Battery Pack Installation',
    description: 'The heavy-duty High-Voltage Battery Pack (HVBP) is securely installed in the primary engine bay, carefully balancing the vehicle center of gravity to optimize tarmac towing traction and stability.',
  },
  {
    number: '05',
    title: 'Cabin Electronics & Commissioning',
    subtitle: 'Telemetry Calibration & Live Testing',
    description: 'The smart Dashboard Control Panel (DCP) is installed in the cabin, wiring harnesses are routed and shielded, and track trials are performed to calibrate acceleration curves and regenerative braking.',
  },
];

export const COMPARISONS: SpecComparison[] = [
  {
    metric: 'Motor Power Output',
    diesel: '~50 HP - Inefficient Fossil Combustion',
    evk: '55 kW (74 HP) - Clean Efficiency >94%',
    isEVKBetter: true,
  },
  {
    metric: 'Starting Torque',
    diesel: 'Requires high RPM build-up for maximum torque',
    evk: 'Instantaneous from 0 RPM (Smooth, effortless pull)',
    isEVKBetter: true,
  },
  {
    metric: 'Annual CO2 Emissions',
    diesel: '~28,000 kg CO2 emitted per unit annually',
    evk: '0g CO2 - 100% Zero-Emission Operation',
    isEVKBetter: true,
  },
  {
    metric: 'Maintenance Overhead',
    diesel: 'High (Frequent oil, filters, belts, belt changes)',
    evk: 'Minimal (-75% lower, zero engine fluids to replace)',
    isEVKBetter: true,
  },
  {
    metric: 'Hourly Energy Cost',
    diesel: 'Extremely high due to fossil diesel combustion',
    evk: 'Reduced by 80% utilizing clean electricity grids',
    isEVKBetter: true,
  },
  {
    metric: 'Tarmac Noise Level',
    diesel: 'Extremely loud (Significant safety hazard)',
    evk: 'Ultra-silent operation (< 65 dB safety threshold)',
    isEVKBetter: true,
  },
  {
    metric: 'Vehicle Lifecycle',
    diesel: 'Rapid wear of engine block and structural strain',
    evk: 'Extended by over 10 additional operational years',
    isEVKBetter: true,
  },
];
