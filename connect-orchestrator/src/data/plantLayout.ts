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
  { id: "PMP-DMA01A-01", name: "DMA01A-01", dma: "DMA 01", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA01A-11", name: "DMA01A-11", dma: "DMA 01", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA01B-14", name: "DMA01B-14", dma: "DMA 01", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA01C-13", name: "DMA01C-13", dma: "DMA 01", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA01C-15", name: "DMA01C-15", dma: "DMA 01", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA02A-16", name: "DMA02A-16", dma: "DMA 02", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA02B-17", name: "DMA02B-17", dma: "DMA 02", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA02C-19", name: "DMA02C-19", dma: "DMA 02", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA02D-21", name: "DMA02D-21", dma: "DMA 02", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA02D-22", name: "DMA02D-22", dma: "DMA 02", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA03A-09", name: "DMA03A-09", dma: "DMA 03", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA03A-10", name: "DMA03A-10", dma: "DMA 03", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA03B-03", name: "DMA03B-03", dma: "DMA 03", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA03C-12", name: "DMA03C-12", dma: "DMA 03", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA03D-05", name: "DMA03D-05", dma: "DMA 03", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA04A-06", name: "DMA04A-06", dma: "DMA 04", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA04A-07", name: "DMA04A-07", dma: "DMA 04", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA04B-08", name: "DMA04B-08", dma: "DMA 04", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA04C-09", name: "DMA04C-09", dma: "DMA 04", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
  { id: "PMP-DMA04D-10", name: "DMA04D-10", dma: "DMA 04", keySensors: ["Thrust Bearing Temperature 3 Value °C", "Vibration X - Inboard Bearing Value", "Pump Efficiency Value %", "Motor Current Value A"] },
];

export const TRUCK_ASSETS: TruckAsset[] = [
  { id: "Truck 101", name: "HT-101", fleet: "Fleet A", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 102", name: "HT-102", fleet: "Fleet A", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 103", name: "HT-103", fleet: "Fleet A", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 104", name: "HT-104", fleet: "Fleet B", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 105", name: "HT-105", fleet: "Fleet B", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 106", name: "HT-106", fleet: "Fleet B", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 107", name: "HT-107", fleet: "Fleet C", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 108", name: "HT-108", fleet: "Fleet C", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 109", name: "HT-109", fleet: "Fleet C", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
  { id: "Truck 110", name: "HT-110", fleet: "Fleet C", keySensors: ["Engine Coolant Temperature Value °C", "Engine Fuel Rate Value l/h", "Engine Load Value %", "Ground Speed Value km/h"] },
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
