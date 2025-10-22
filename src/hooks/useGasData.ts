import { useState, useEffect } from "react";
import { collection, getDocs, onSnapshot, query, orderBy, limit } from "firebase/firestore";
import { db } from "../firebaseConfig";

export interface GasReading {
    id: string;
    C2H5OH_ppm: number;
    C3H6O_ppm: number;
    C6H6_ppm: number;
    C7H8_ppm: number;
    CO2_ppm: number;
    NH3_ppm: number;
    R_sR_0: number;
    Smoke_ppm: number;
    timestamp: number;
}

export function useGasData(realtime = true) {
  const [data, setData] = useState<GasReading[]>([]);

  useEffect(() => {
    const q = query(collection(db, "gas_readings"), orderBy("timestamp", "desc"), limit(50));

    if (realtime) {
      const unsub = onSnapshot(q, (snapshot) => {
        const docs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as GasReading[];
        setData(docs.reverse());
      });
      return () => unsub();
    } else {
      getDocs(q).then((snapshot) => {
        const docs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as GasReading[];
        setData(docs.reverse());
      });
    }
  }, [realtime]);

  return data;
}
