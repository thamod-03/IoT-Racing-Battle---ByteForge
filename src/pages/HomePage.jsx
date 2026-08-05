import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { rtdb } from "../firebaseConfig";
import { ref, onValue } from "firebase/database";

import carOneImage from "../assets/byteforge_car_white_bg_removed.png";
import carTwoImage from "../assets/byteforge_car_black_bg_removed.png";

const HomePage = () => {
  const navigate = useNavigate();

  const [cars, setCars] = useState({
    car1: { battery: 0, temperature: 0, speed: 0 },
    car2: { battery: 0, temperature: 0, speed: 0 },
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const car1Ref = ref(rtdb, "/car1");
    const car2Ref = ref(rtdb, "/car2");

    const unsubCar1 = onValue(car1Ref, (snapshot) => {
      const data = snapshot.val();

      setCars((prev) => ({
        ...prev,
        car1: {
          battery: Number(data?.battery || 0),
          temperature: Number(data?.temperature || 0),
          speed: Number(data?.speed || 0),
        },
      }));

      setLoading(false);
    });

    const unsubCar2 = onValue(car2Ref, (snapshot) => {
      const data = snapshot.val();

      setCars((prev) => ({
        ...prev,
        car2: {
          battery: Number(data?.battery || 0),
          temperature: Number(data?.temperature || 0),
          speed: Number(data?.speed || 0),
        },
      }));

      setLoading(false);
    });

    return () => {
      unsubCar1();
      unsubCar2();
    };
  }, []);

  const car1Ready = cars.car1.battery >= 35;
  const car2Ready = cars.car2.battery >= 35;
  const raceReady = car1Ready && car2Ready;

  const handleStartBattle = () => {
    if (!raceReady) return;
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-white via-slate-50 to-purple-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <section className="text-center">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-xs font-black uppercase tracking-[0.25em] text-slate-500 shadow-sm">
            <span className="text-purple-600">⌁</span>
            Smart. Connected. Competitive.
          </div>

          <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            IoT Racing Battle By{" "}
            <span className="bg-linear-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent">
              ByteForge
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-base font-medium leading-7 text-slate-500 sm:text-lg">
            Real-time IoT telemetry, head-to-head racing, battery monitoring,
            and smart race battle control.
          </p>
        </section>

        <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <CarCard
            title="Car 1"
            label="Racer One"
            image={carOneImage}
            battery={cars.car1.battery}
            temperature={cars.car1.temperature}
            speed={cars.car1.speed}
            loading={loading}
            accent="blue"
          />

          <CarCard
            title="Car 2"
            label="Racer Two"
            image={carTwoImage}
            battery={cars.car2.battery}
            temperature={cars.car2.temperature}
            speed={cars.car2.speed}
            loading={loading}
            accent="purple"
          />
        </section>

        <section className="mt-14 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-white text-3xl shadow-lg">
            🏆
          </div>

          <h2 className="mt-5 text-3xl font-black text-slate-950">
            Ready to Race?
          </h2>

          <p className="mt-2 text-sm font-medium text-slate-500">
            Start the battle after both cars are ready.
          </p>

          {!raceReady && (
            <div className="mx-auto mt-5 max-w-xl rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-bold text-red-600">
              Race cannot start. Both cars must have at least 35% battery.
            </div>
          )}

          <button
            onClick={handleStartBattle}
            disabled={!raceReady}
            className={`mt-6 rounded-2xl px-10 py-4 text-lg font-black shadow-lg transition ${
              raceReady
                ? "bg-blue-600 text-white hover:-translate-y-1 hover:bg-blue-700"
                : "cursor-not-allowed bg-slate-300 text-slate-500"
            }`}
          >
            Start Battle →
          </button>
        </section>
      </div>
    </div>
  );
};

const CarCard = ({
  title,
  label,
  image,
  battery,
  temperature,
  speed,
  loading,
  accent,
}) => {
  const accentStyles = {
    blue: {
      badge: "bg-blue-600",
      glow: "shadow-blue-100",
      border: "border-blue-100",
      imageBg: "from-blue-50 via-white to-slate-50",
    },
    purple: {
      badge: "bg-purple-600",
      glow: "shadow-purple-100",
      border: "border-purple-100",
      imageBg: "from-purple-50 via-white to-slate-50",
    },
  };

  const style = accentStyles[accent];

  return (
    <div
      className={`overflow-hidden rounded-[30px] border ${style.border} bg-white shadow-xl ${style.glow}`}
    >
      <div className="flex items-center justify-between px-6 pt-6">
        <div
          className={`rounded-br-3xl rounded-tl-2xl ${style.badge} px-7 py-3 text-sm font-black uppercase tracking-wide text-white`}
        >
          {title}
        </div>

        <div className="rounded-full bg-green-50 px-4 py-2 text-xs font-black uppercase tracking-wide text-green-600">
          ● Online
        </div>
      </div>

      <div
        className={`mx-6 mt-6 rounded-3xl bg-linear-to-br ${style.imageBg} p-6`}
      >
        <img
          src={image}
          alt={title}
          className="mx-auto h-56 w-full object-contain drop-shadow-2xl"
        />
      </div>

      <div className="px-6 py-6">
        <h3 className="text-2xl font-black text-slate-950">{label}</h3>

        <p className="mt-1 text-sm font-medium text-slate-500">
          Live telemetry status • Speed:{" "}
          <span className="font-black text-slate-700">
            {loading ? "--" : speed.toFixed(2)} m/s
          </span>
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <BatteryPanel value={battery} loading={loading} />
          <TemperaturePanel value={temperature} loading={loading} />
        </div>
      </div>
    </div>
  );
};

const BatteryPanel = ({ value, loading }) => {
  const safeValue = Math.min(Number(value || 0), 100);

  const status =
    safeValue >= 60 ? "Good" : safeValue >= 35 ? "Low" : "Critical";

  const barColor =
    safeValue >= 60
      ? "bg-green-500"
      : safeValue >= 35
        ? "bg-yellow-500"
        : "bg-red-500";

  const textColor =
    safeValue >= 60
      ? "text-green-600"
      : safeValue >= 35
        ? "text-yellow-600"
        : "text-red-600";

  return (
    <div className="rounded-3xl border border-slate-100 bg-slate-50 p-5">
      <p className="text-xs font-black uppercase tracking-wide text-slate-400">
        Battery Level
      </p>

      <div className="mt-4 flex items-center gap-4">
        <BatteryIcon value={safeValue} />
        <p className="text-4xl font-black text-slate-950">
          {loading ? "--" : safeValue}
          <span className="text-xl">%</span>
        </p>
      </div>

      <div className="mt-4 h-2 rounded-full bg-slate-200">
        <div
          className={`h-2 rounded-full ${barColor}`}
          style={{ width: `${safeValue}%` }}
        />
      </div>

      <p className={`mt-3 text-sm font-bold ${textColor}`}>⚡ {status}</p>
    </div>
  );
};

const TemperaturePanel = ({ value, loading }) => {
  const temp = Number(value || 0);

  const status = temp >= 50 ? "High" : temp >= 40 ? "Warm" : "Normal";

  const barColor =
    temp >= 50 ? "bg-red-500" : temp >= 40 ? "bg-yellow-500" : "bg-pink-500";

  const textColor =
    temp >= 50
      ? "text-red-600"
      : temp >= 40
        ? "text-yellow-600"
        : "text-slate-600";

  return (
    <div className="rounded-3xl border border-slate-100 bg-slate-50 p-5">
      <p className="text-xs font-black uppercase tracking-wide text-slate-400">
        Temperature
      </p>

      <div className="mt-4 flex items-center gap-4">
        <div className="text-5xl">🌡️</div>
        <p className="text-4xl font-black text-slate-950">
          {loading ? "--" : temp.toFixed(1)}
          <span className="text-xl">°C</span>
        </p>
      </div>

      <div className="mt-4 h-2 rounded-full bg-slate-200">
        <div
          className={`h-2 rounded-full ${barColor}`}
          style={{ width: `${Math.min(temp, 100)}%` }}
        />
      </div>

      <p className={`mt-3 text-sm font-bold ${textColor}`}>● {status}</p>
    </div>
  );
};

const BatteryIcon = ({ value }) => {
  const level = Math.ceil((value / 100) * 4);

  return (
    <div className="flex items-center gap-1">
      <div className="flex h-8 w-14 items-center gap-1 rounded-md border-2 border-green-500 p-1">
        {[1, 2, 3, 4].map((bar) => (
          <div
            key={bar}
            className={`h-full flex-1 rounded-sm ${
              bar <= level ? "bg-green-500" : "bg-slate-200"
            }`}
          />
        ))}
      </div>
      <div className="h-4 w-1 rounded-r bg-green-500" />
    </div>
  );
};

export default HomePage;
