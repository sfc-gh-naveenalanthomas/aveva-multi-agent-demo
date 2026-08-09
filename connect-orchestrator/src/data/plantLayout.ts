export interface PumpAsset {
  id: string;
  name: string;
  dma: string;
  keySensors: string[];
}

export interface TruckAsset {
  id: string;
  name: string;
  fleet: string;
  keySensors: string[];
}

export const PUMP_ASSETS: PumpAsset[] = [
  { id: "PMP-DMA01A-01", name: "FLOT-A01", dma: "Flotation A", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA01A-11", name: "FLOT-A02", dma: "Flotation A", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA01B-14", name: "FLOT-A03", dma: "Flotation A", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA01C-13", name: "FLOT-A04", dma: "Flotation A", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA01C-15", name: "FLOT-A05", dma: "Flotation A", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA02A-16", name: "FLOT-B01", dma: "Flotation B", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA02B-17", name: "FLOT-B02", dma: "Flotation B", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA02C-19", name: "FLOT-B03", dma: "Flotation B", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA02D-21", name: "FLOT-B04", dma: "Flotation B", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA02D-22", name: "FLOT-B05", dma: "Flotation B", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA03A-09", name: "TAIL-R01", dma: "Tailings Reclaim", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA03A-10", name: "TAIL-R02", dma: "Tailings Reclaim", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA03B-03", name: "TAIL-R03", dma: "Tailings Reclaim", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA03C-12", name: "TAIL-R04", dma: "Tailings Reclaim", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA03D-05", name: "TAIL-R05", dma: "Tailings Reclaim", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA04A-06", name: "AMD-01", dma: "Acid Mine Drainage", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA04A-07", name: "AMD-02", dma: "Acid Mine Drainage", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA04B-08", name: "AMD-03", dma: "Acid Mine Drainage", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA04C-09", name: "AMD-04", dma: "Acid Mine Drainage", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA04D-10", name: "AMD-05", dma: "Acid Mine Drainage", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
];

export const TRUCK_ASSETS: TruckAsset[] = [
  { id: "Truck 101", name: "HT-101", fleet: "Pit-to-Crusher", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 102", name: "HT-102", fleet: "Pit-to-Crusher", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 103", name: "HT-103", fleet: "Pit-to-Crusher", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 104", name: "HT-104", fleet: "Pit-to-Crusher", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 105", name: "HT-105", fleet: "Waste Haul", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 106", name: "HT-106", fleet: "Waste Haul", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 107", name: "HT-107", fleet: "Waste Haul", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 108", name: "HT-108", fleet: "Waste Haul", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 109", name: "HT-109", fleet: "Stockpile Transfer", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 110", name: "HT-110", fleet: "Stockpile Transfer", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
];

export const SENSOR_THRESHOLDS: Record<string, { normal: [number, number]; warning: [number, number]; critical: number }> = {
  "Thrust Bearing Temperature 3 Value °C": { normal: [30, 65], warning: [65, 80], critical: 85 },
  "Vibration X - Inboard Bearing Value": { normal: [0, 4], warning: [4, 7], critical: 9 },
  "Pump Efficiency Value %": { normal: [70, 100], warning: [55, 70], critical: 50 },
  "Motor Current Value A": { normal: [10, 45], warning: [45, 60], critical: 65 },
  "Motor Power Value kW": { normal: [50, 180], warning: [180, 220], critical: 250 },
  "Discharge Pressure Value bar": { normal: [2, 6], warning: [6, 8], critical: 9 },
  "Engine Coolant Temperature Value °C": { normal: [70, 95], warning: [95, 110], critical: 120 },
  "Engine Fuel Rate Value l/h": { normal: [20, 60], warning: [60, 80], critical: 90 },
  "Engine Load Value %": { normal: [20, 75], warning: [75, 90], critical: 95 },
  "Ground Speed Value km/h": { normal: [0, 45], warning: [45, 55], critical: 60 },
};
